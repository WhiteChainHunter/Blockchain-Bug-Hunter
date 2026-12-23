# [BBH-2026-2-000339] nodeView/wallet: Broken minConfirmations filter (missing state.fullHeight), non-atomic mining reward resolution lost on reorg, and premature WalletRegistry.cache mutation

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000339` (Local Audit Ref: `ERGO-25`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L8, L10` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/nodeView/wallet/ErgoWalletActor.scala:306-313, 443-445, 462-478` (`readFiltered`, `CheckSeed`, `AddBox`)
  - `src/main/scala/org/ergoplatform/nodeView/wallet/WalletScanLogic.scala:92-99` (`scanBlockTransactions`)
  - `src/main/scala/org/ergoplatform/nodeView/wallet/persistence/WalletRegistry.scala:259-313, 367-443` (`updateOnBlock`, `updateScans`, `removeScan`)
- **Excerpt**:
  ```scala
  // ErgoWalletActor.scala:474-478
  val heightTo = if (minConfNum == 0) {
    maxHeight
  } else {
    Math.min(maxHeight,  - minConfNum) // missing `state.fullHeight`!
  }

  // WalletScanLogic.scala:94-97
  val resolvedBoxes = miningBoxes.map { tb =>
    registry.removeScan(tb.box.id, MiningScanId)
    tb.copy(scans = Set(PaymentsScanId))
  }
  ```
- **Root Cause**:
  1. `ErgoWalletActor.scala:477` omits `state.fullHeight` before `- minConfNum`. For any `minConfirmations > 0`, `heightTo` is negative; big-endian two's-complement bytes (`0xFF...`) sort above all positive heights in LevelDB, so `GET /wallet/transactions?minConfirmations=N` and `transactionsByScanId` return all transactions including 0-confirmation ones.
  2. `WalletScanLogic.scala:95` calls `registry.removeScan(tb.box.id, MiningScanId)` which immediately writes to `LDBVersionedStore` under `store.lastVersionID` (the *previous* block's version) before `registry.updateOnBlock(scanRes, blockId, height)` commits `PaymentsScanId` under `blockId`. On a 1-block reorg at reward maturity height (or crash/error before `updateOnBlock`), the `PaymentsScanId` insert is rolled back while the `MiningScanId` deletion persists in the prior version, permanently losing track of the mining reward box until full rescan (and overwriting any co-existing external scans).
  3. `WalletRegistry.updateOnBlock` (lines 262, 348–354) and `updateScans` (lines 378–387) mutate `this.cache` before validation and `bag.transact(store, ...)` succeed, leaving `cache` stale on DB or digest failure. Also `CheckSeed` (line 312) returns `Failure(...)` instead of `Boolean` when uninitialized (causing `ClassCastException` in `ErgoWalletReader.checkSeed`), and `AddBox` (line 444) ignores `updateScans`'s `Try` and always returns `Success(())`.
- **Minimal Fix**: Fix line 477 to `Math.min(maxHeight, state.fullHeight - minConfNum)`; move mining-reward scan transitions into the `updateOnBlock` `KeyValuePairsBag` transaction; mutate `WalletRegistry.cache` only inside `.map` after `bag.transact` succeeds; propagate `AddBox` errors and handle uninitialized `CheckSeed` with `StatusReply`/typed response.
