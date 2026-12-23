# [BBH-2026-2-000342] network / state: Cross-thread data races on actor-owned mutable state (DeliveryTracker, ErgoSyncTracker, NetworkController.connections, UtxoSetSnapshotProcessor)

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000342` (Local Audit Ref: `ERGO-28`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L7, L8, L9` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/http/api/ErgoPeersApiRoute.scala:36-42`, `src/main/scala/org/ergoplatform/ErgoApp.scala:109-120, 168-194`
  - `src/main/scala/scorex/core/network/NetworkController.scala:300-356`
  - `src/main/scala/org/ergoplatform/nodeView/history/storage/modifierprocessors/UtxoSetSnapshotProcessor.scala:40-42, 70-71, 94-96, 159-163`
- **Root Cause**:
  1. Non-thread-safe `DeliveryTracker` (see `DeliveryTracker.scala:37-38`) and `ErgoSyncTracker` (`mutable.Map`s mutated by `ErgoNodeViewSynchronizer`) are read directly without synchronization on Akka HTTP threads (`GET /peers/syncInfo`, `GET /peers/trackInfo`) and in `ErgoStatsCollector`.
  2. `NetworkController` accesses mutable `var connections` and `var unconfirmedConnections` from 3 `scheduler.scheduleWithFixedDelay` lambdas and a `Future.foreach` callback off the actor thread, and never cancels those `Cancellable` handles in `postStop`.
  3. `UtxoSetSnapshotProcessor` stores `_manifest` and `_cachedDownloadPlan` in non-volatile `var`s mutated by `ErgoNodeViewSynchronizer` (`registerManifestToDownload`, `getChunkIdsToDownload`, `registerDownloadedChunk`) and concurrently read/cleared by `ErgoNodeViewHolder` (`createPersistentProver`, `onUtxoSnapshotApplied`), and line 159 ignores the `Try` result of `historyStorage.insert`.
- **Minimal Fix**: Query `DeliveryTracker`/`ErgoSyncTracker` via ask messages to `ErgoNodeViewSynchronizer`; replace scheduler closures in `NetworkController` with self-sent tick messages and cancel handles in `postStop`; guard snapshot plan state cleanly (or keep ownership in one actor) and check `historyStorage.insert` return value before updating `downloadedChunkIds`.
