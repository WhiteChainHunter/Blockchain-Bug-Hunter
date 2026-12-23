# [BBH-2026-2-000337] local (MempoolAuditor): Permanent MempoolAuditor deadlock on any CleanupWorker Future failure

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000337` (Local Audit Ref: `ERGO-23`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L7, L8` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/local/CleanupWorker.scala:37-53` (`CleanupWorker.receive`)
  - `src/main/scala/org/ergoplatform/local/MempoolAuditor.scala:70-84` (`working`, `initiateCleanup`)
- **Excerpt**:
  ```scala
  // CleanupWorker.scala:39-53
  validatePool(validator, mempool)
    .map { case (validated, toEliminate) =>
      ...
      s ! CleanupDone
    }.andThen { case Failure(ex) =>
      logger.error("Mempool validation failed", ex)
    }
  ```
- **Root Cause**: `MempoolAuditor` transitions to `working` upon sending `RunCleanup` and ignores all further `RecheckMempool` events until `CleanupDone` arrives. In `CleanupWorker`, `s ! CleanupDone` is only executed inside `.map` (the `Success` path). On `Failure(ex)`, `CleanupDone` is never sent and `CleanupWorker` does not throw in `receive`, so `MempoolAuditor`'s `supervisorStrategy` (line 47) is never triggered either.
- **Impact**: Any single transient exception inside `validatePool` permanently deadlocks `MempoolAuditor` in `working`, halting all future mempool re-validation and transaction rebroadcasting until node restart.
- **Minimal Fix**: Move `s ! CleanupDone` into `.andThen { case Failure(ex) => logger.error("Mempool validation failed", ex); s ! CleanupDone; case Success(_) => s ! CleanupDone }`.
