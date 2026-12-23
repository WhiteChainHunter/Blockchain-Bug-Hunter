# [BBH-2026-2-000338] mining (CandidateGenerator): Crash & candidate wipe via unauthenticated /mining/solution, block-packing stall on invalid feeTx, and StorageRentClaimBuilder feeDust miscalculation

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000338` (Local Audit Ref: `ERGO-24`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L5, L9` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/mining/CandidateGenerator.scala:248-280, 771-777, 984-994, 1084-1090`
  - `src/main/scala/org/ergoplatform/http/api/MiningApiRoute.scala:77-84` (`solutionR`)
  - `src/main/scala/org/ergoplatform/mining/StorageRentClaimBuilder.scala:203-214` (`buildClaim`)
- **Excerpt**:
  ```scala
  // CandidateGenerator.scala:258-277
  val newBlock = state.cachedCandidate
    .map(candidate => completeBlock(candidate.candidateBlock, solution))
    .filter(block => ergoSettings.chainSettings.powScheme.validate(block.header).isSuccess)
    .getOrElse {
      completeBlock(state.cachedPreviousCandidate.get.candidateBlock, solution)
    }
  ...
  case Failure(exception) =>
    context.become(initialized(state.copy(cachedCandidate = None, cachedPreviousCandidate = None)))

  // CandidateGenerator.scala:1084-1089
  case Failure(e) =>
    log.warn(s"Fee collecting tx is invalid, not including it, ...")
    current -> invalidTxs

  // StorageRentClaimBuilder.scala:203-204
  val feeDust = dustLimit(p2pkCandidate(0L, minerTree, currentHeight), 0, parameters)
  val dropRecreations = sweptFees > 0 && sweptFees < feeDust
  ```
- **Root Cause**:
  1. `POST /mining/solution` is unauthenticated. When any invalid/stale solution arrives while `cachedPreviousCandidate` is `None` (true after every `FullBlockApplied`), line 263 executes `.get` on `None`, crashing and restarting `CandidateGenerator` (re-scanning 500 full blocks on restart). Even when `cachedPreviousCandidate` is `Some`, a bogus solution hits line 273 and clears *both* `cachedCandidate` and `cachedPreviousCandidate`, rejecting valid solutions from honest miners.
  2. In `collectRewards` (line 987), `feeBoxes.toArray.toColl.flatMap(_.additionalTokens).take(MaxAssetsPerBox)` neither sums duplicate token IDs nor bounds serialized `minerBox` size to `ErgoBox.MaxBoxSize` (4096 bytes). When adding a mempool tx makes `feeTx.statefulValidity` fail, `collectTxs` line 1089 immediately terminates packing (`current -> invalidTxs`) without skipping or invalidating `tx`, allowing a single high-fee mempool tx with many tokens in its fee box to stall block packing across all future candidates.
  3. In `StorageRentClaimBuilder`, `feeDust` is priced with `0L` at index `0` (1-byte VLQ value), whereas the emitted fee output encodes `sweptFees` (2–5 byte VLQ) at index `finalClaimed.length`. When `sweptFees` falls between the two dust limits, the claim tx fails dust validation and `CandidateGenerator.scala:771-777` permanently removes all its valid input boxes from the storage-rent index. (Also `CandidateGenerator.extraIndexSynced` on line 296 is a non-volatile singleton `var` never reset if the indexer lags after a reorg, and `getBlockMiningTimeAvg` line 422 throws `MatchError` on < 2 headers.)
- **Minimal Fix**: Safely map `state.cachedPreviousCandidate` without `.get` and do not wipe valid `cachedCandidate` on an invalid external solution (and consider `withAuth` on `solutionR`); in `collectTxs` on `feeTx` failure, skip `tx` (`loop(mempoolTxs.tail, acc, lastFeeTx, invalidTxs)`) and aggregate/cap `feeAssets` to fit `ErgoBox.MaxBoxSize`; compute `feeDust` using `p2pkCandidate(sweptFees, minerTree, currentHeight)` at the actual output index.
