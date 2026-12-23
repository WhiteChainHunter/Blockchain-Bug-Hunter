# [BBH-2026-2-000334] nodeView/state (UtxoState): UtxoState.applyModifier commits state to disk before verifying ADProofsRoot while keepVersions == 0, causing node crash and invalid-block persistence on restart

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000334` (Local Audit Ref: `ERGO-20`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L1, L8` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Exact Location & Symbols**:
  - `src/main/scala/org/ergoplatform/nodeView/state/UtxoState.scala:121-129, 145-194, 209-215` (`UtxoState.applyModifier`)
  - `src/main/scala/org/ergoplatform/nodeView/ErgoNodeViewHolder.scala:611-618` (`restoreConsistentState`)
- **Root Cause**:
  During initial sync (`fb.height < estimatedTip - keepVersions`), `UtxoState.applyModifier` disables undo history by setting `store.setKeepVersions(0)` (lines 126-128). It then commits the new block's state and `bestVersionKey -> fb.id` directly to LevelDB via `persistentProver.generateProofAndUpdateStorage(meta)` at line 145 **before** checking `ADProofsRoot` at line 158:
  ```scala
  // UtxoState.scala:145, 158, 176-177, 212-213
  var proofBytes = persistentProver.generateProofAndUpdateStorage(meta)
  ...
  if (!java.util.Arrays.equals(fb.header.ADProofsRoot, proofHash)) {
    ...
    persistentProver.rollback(inRoot)
      .ensuring(java.util.Arrays.equals(persistentProver.digest, inRoot))
  ```
  Because `keepVersions == 0` cleared `inRoot` from `LDBVersionedStore.versions`, `persistentProver.rollback(inRoot)` returns `Failure(NoSuchElementException)`, causing `.ensuring(...)` (at lines 177 and again in `recoverWith` at line 213) to throw an uncaught `AssertionError`.
- **Concrete Attack Path & Impact**:
  If a syncing UTXO node encounters a block whose transactions and `stateRoot` are valid but whose `ADProofsRoot` does not match the generated proof hash (e.g., crafted block during sync or prover buffer contamination):
  1. `AssertionError` escapes `applyModifier`, escalates through `ErgoNodeViewHolder.supervisorStrategy`, and shuts down the node.
  2. Because `FullBlockProcessor` already updated `BestFullBlockKey -> fb.id` and line 145 already persisted `bestVersionKey -> fb.id` to `UtxoState`'s store, on restart `restoreConsistentState` (`ErgoNodeViewHolder.scala:616`: `case (stateId, Some(block), _) if stateId == block.id`) silently accepts the invalid block as canonical without ever marking it invalid.
- **Minimal Remediation**:
  Generate and verify `proofBytes` (`ADProofs.proofDigest(proofBytes) == fb.header.ADProofsRoot`) in memory via `persistentProver.avlProver.generateProof()` (or preserve `keepVersions >= 1` across `applyModifier`) **before** persisting changes to `LDBVersionedStore` via `updateStorage`.
