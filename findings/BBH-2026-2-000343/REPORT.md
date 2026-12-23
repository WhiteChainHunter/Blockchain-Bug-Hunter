# [BBH-2026-2-000343] network (ModifiersReq): Response amplification in modifiersReq via duplicate IDs and unbounded availableManifests / nipopowProviders maps

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000343` (Local Audit Ref: `ERGO-29`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/network/ErgoNodeViewSynchronizer.scala:965-987, 1226-1271, 1420-1422` (`processSnapshotsInfo`, `modifiersReq`, `peerManagerEvents`)
- **Root Cause**:
  1. `modifiersReq` does not deduplicate `invData.ids` (up to 400 IDs per `RequestModifier` message) and eagerly loads all requested byte arrays into `objs` before sending. Repeating a single 1–2 MB `BlockTransactions` or `ADProofs` ID 400 times in one ~12.8 KB request triggers 400 lookups and up to 400 separate ~1–2 MB `Modifiers` frames (~400–800 MB outbound traffic from a 12.8 KB request).
  2. `processSnapshotsInfo` inserts entries into `availableManifests` even when `utxoBootstrap = false` or after bootstrap completes, and `DisconnectedPeer` never prunes disconnected peers from `availableManifests` or `nipopowProviders`.
- **Minimal Fix**: Deduplicate `invData.ids.distinct` in `modifiersReq` and cap total bytes served per request; ignore `SnapshotsInfo` unless `utxoBootstrap && hr.fullBlockHeight == 0 && !hr.isUtxoSnapshotApplied`, cap `availableManifests`, and prune disconnected peers in `DisconnectedPeer`.
