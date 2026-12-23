# [BBH-2026-2-000335] nodeView/state (DigestState): DigestState.validateTransactions silently discards ADProofs, stateRoot, and double-spend validation below checkpointHeight

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000335` (Local Audit Ref: `ERGO-21`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L1, L8` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Exact Location & Symbols**:
  - `src/main/scala/org/ergoplatform/nodeView/state/DigestState.scala:40-62` (`DigestState.validateTransactions`)
  - `src/main/scala/org/ergoplatform/nodeView/state/ErgoState.scala:135-138` (`ErgoState.execTransactions`)
  - `src/main/resources/mainnet.conf:69-76`
- **Root Cause**:
  In `DigestState.validateTransactions`, `ErgoState.stateChanges(transactions)` and `proofs.verify(stateChanges, rootDigest, expectedHash).get` are evaluated inside `knownBoxesTry: Try[Map[...]]`, which is only inspected when `checkBoxExistence` is called:
  ```scala
  // DigestState.scala:45-61
  val knownBoxesTry =
    ErgoState.stateChanges(transactions).map { stateChanges =>
      val boxesFromProofs: Seq[ErgoBox] =
        proofs.verify(stateChanges, rootDigest, expectedHash).get.map(v => ErgoBoxSerializer.parseBytes(v))
      (transactions.flatMap(_.outputs) ++ boxesFromProofs).map(o => (ByteArrayWrapper(o.id), o)).toMap
    }
  ...
  ErgoState.execTransactions(transactions, currentStateContext, nodeSettings)(checkBoxExistence).toTry.map(_ => ())

  // ErgoState.scala:135-137
  val checkpointHeight = nodeSettings.checkpoint.map(_.height).getOrElse(0)
  if (currentStateContext.currentHeight <= checkpointHeight) { Valid(0L) }
  ```
  When `currentHeight <= checkpointHeight` (mainnet default `1,231,454`), `execTransactions` short-circuits to `Valid(0L)` without calling `checkBoxExistence`, silently discarding any `Failure` in `knownBoxesTry`.
- **Concrete Attack Path & Impact**:
  For all blocks at `height <= checkpointHeight`, a `DigestState` node skips verifying `ADProofs`, `stateRoot` transitions, and intra-block double-spends (unlike `UtxoState`, which still applies `stateChanges` and validates `fbDigestIncorrect` below `checkpointHeight`). On any fork below `checkpointHeight` (e.g., during initial sync before reaching the checkpoint block or on custom chains), a Digest node accepts blocks with forged `stateRoot`s, invalid `ADProofs`, and double-spent UTXOs, violating the documented checkpoint invariant (`mainnet.conf:69-70`) and diverging from UTXO mode.
- **Minimal Remediation**:
  Explicitly flatMap on `knownBoxesTry` in `DigestState.validateTransactions` before returning the result of `execTransactions`:
  ```scala
  knownBoxesTry.flatMap { knownBoxes =>
    ErgoState.execTransactions(transactions, currentStateContext, nodeSettings)(id =>
      knownBoxes.get(ByteArrayWrapper(id)).fold[Try[ErgoBox]](Failure(...))(Success(_))
    ).toTry.map(_ => ())
  }
  ```
