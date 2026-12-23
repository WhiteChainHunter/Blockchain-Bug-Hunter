# [BBH-2026-2-000340] nodeView/history: reportModifierIsInvalid drops validityRow in header-only branch, leaves stale heightIdsKey, omits Extension, and HistoryStorage.remove swallows errors

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000340` (Local Audit Ref: `ERGO-26`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L1, L8` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032)) |

## Technical Details & Defensive Remediation

- **Locations**:
  - `src/main/scala/org/ergoplatform/nodeView/history/ErgoHistory.scala:133-187, 200-206` (`reportModifierIsInvalid`, `correspondingHeader`)
  - `src/main/scala/org/ergoplatform/nodeView/history/storage/HistoryStorage.scala:285-295` (`remove`)
- **Excerpt**:
  ```scala
  // ErgoHistory.scala:150-157
  if (!bestFullIsInvalidated) {
    //Only headers chain involved
    historyStorage.insert(
      newBestHeaderOpt.map(h => BestHeaderKey -> idToBytes(h.id)).toArray,
      BlockSection.emptyArray
    )

  // HistoryStorage.scala:288-294
  objectsStore.remove(idsToRemove.map(idToBytes)).map { _ =>
    ...
    indexStore.remove(indicesToRemove.map(_.data)).map { _ => ... }
  }
  ```
- **Root Cause**:
  1. When `bestHeaderIsInvalidated && !bestFullIsInvalidated` (`ErgoHistory.scala:150-157`), `validityRow` is omitted from `historyStorage.insert`, leaving invalidated headers and sections unmarked (`Unknown` instead of `Invalid`).
  2. Neither rollback branch in `reportModifierIsInvalid` updates `heightIdsKey(h.height)` to demote invalidated headers from index 0, so `bestHeaderIdAtHeight` and `isInBestChain` continue returning invalidated headers. Also `Extension` is missing from both `validityRow` (line 135) and `correspondingHeader` (lines 200–206).
  3. `HistoryStorage.remove` uses `.map` instead of `.flatMap`, silently discarding any `Failure` from `indexStore.remove`.
- **Minimal Fix**: Include `validityRow` (with `h.extensionId`) in line 152, add `case ext: Extension => typedModifierById[Header](ext.headerId)` to `correspondingHeader`, rewrite `heightIdsKey` along the new best chain when `BestHeaderKey` changes, and use `.flatMap` in `HistoryStorage.remove`.
