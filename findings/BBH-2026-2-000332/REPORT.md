# [BBH-2026-2-000332] avldb/state: VersionedLDBAVLStorage.rollback silently discards LDBVersionedStore.rollbackTo failures via unit-widening & Array[Byte] identity check (DigestState.rollbackTo calls store.clean before require fails)

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000332` (Local Audit Ref: `ERGO-07`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L1, L8` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `avldb/src/main/scala/scorex/crypto/authds/avltree/batch/VersionedLDBAVLStorage.scala:43-52` (`VersionedLDBAVLStorage.rollback`)
  - `src/main/scala/org/ergoplatform/nodeView/state/DigestState.scala:35-36, 89-98` (`DigestState` constructor, `DigestState.rollbackTo`)
- **Excerpt**:
  ```scala
  // VersionedLDBAVLStorage.scala:43-48
  override def rollback(version: ADDigest): Try[(ProverNodes[DigestType], Int)] = Try {
    if (!this.version.contains(version)) { // do not rollback to self
      log.info(s"Doing rollback from ${this.version.map(Base16.encode)} to ${Base16.encode(version)}:")
      store.rollbackTo(version)
    }
  }.flatMap(_ => restorePrunedRootNode())

  // DigestState.scala:35-36, 92-97
  store.lastVersionID
    .foreach(id => require(version == bytesToVersion(id), "version should always be equal to store.lastVersionID"))
  ...
  Try(store.rollbackTo(versionBytes)).map { _ =>
    store.clean(nodeSettings.keepVersions)
    val rootHash = ADDigest @@ store.get(versionBytes).get
    new DigestState(version, rootHash, store, ergoSettings)
  }
  ```
- **Root Cause**: `LDBVersionedStore.rollbackTo` already returns `Try[Unit]` (`LDBVersionedStore.scala:353`), returning `Failure(NoSuchElementException)` or `Failure(IOException)` rather than throwing.
  1. In `VersionedLDBAVLStorage.rollback`, wrapping `store.rollbackTo(version)` inside `Try { ... }` discards the inner `Try[Unit]` via unit-widening, turning `Failure` into `Success(())`, and proceeds to `restorePrunedRootNode()`, returning `Success` with the **un-rolled-back** AVL+ root. Furthermore, `this.version.contains(version)` compares `Array[Byte]` by object identity (`==`) instead of `sameElements`.
  2. In `DigestState.rollbackTo`, `Try(store.rollbackTo(versionBytes)).map { ... }` wraps the inner `Try[Unit]` in `Success(Failure(ex))`, still executes `store.clean(nodeSettings.keepVersions)`, and then fails late inside `new DigestState(...)`'s constructor `require(version == bytesToVersion(id))` (lines 35–36), masking the underlying rollback error after mutating/cleaning version history.
- **Impact**: On any failed rollback in UTXO mode (e.g., deep reorg exceeding `keepVersions`, missing version after restart, or LevelDB write failure), `VersionedLDBAVLStorage.rollback` silently reports `Success` while the persistent store remains at the old fork state, corrupting consensus state. In Digest mode, the constructor `require` prevents silent `Success`, but `store.clean(keepVersions)` still executes prematurely and masks the root cause.
- **Minimal Remediation**:
  - In `VersionedLDBAVLStorage.rollback`:
    ```scala
    val rollbackTry =
      if (this.version.exists(_.sameElements(version))) Success(())
      else store.rollbackTo(version)
    rollbackTry.flatMap(_ => restorePrunedRootNode())
    ```
  - In `DigestState.rollbackTo`: replace `Try(store.rollbackTo(versionBytes)).map` with `store.rollbackTo(versionBytes).map`.
