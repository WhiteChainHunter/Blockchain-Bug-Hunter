# [BBH-2026-3-000345] ergo-core / avldb: Parameters.MaxBlockSizeMax omitted from Parameters.maxValues & infinite recursion in ByteArrayUtils.BYTE_ARRAY_COMPARATOR.compare

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000345` (Local Audit Ref: `ERGO-31`) |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L4, L6` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033)) |

## Technical Details & Defensive Remediation

- **Exact Location & Symbols**:
  - `ergo-core/src/main/scala/org/ergoplatform/settings/Parameters.scala:168, 315, 358-362` (`MaxBlockSizeMax`, `maxValues`, `updateParams`)
  - `avldb/src/main/scala/scorex/db/ByteArrayUtils.scala:6-8` (`BYTE_ARRAY_COMPARATOR.compare`)
- **Root Cause**:
  1. `Parameters.MaxBlockSizeMax = 1024 * 1024` (1 MB) is defined at line 315 but omitted from `Parameters.maxValues` (lines 358-362). `updateParams` (line 168) falls back to `Int.MaxValue / 2` (~1.07 GB), allowing miners to vote `maxBlockSize` arbitrarily above 1 MB (which would also clash with P2P frame limits and cause memory exhaustion).
  2. `ByteArrayUtils.BYTE_ARRAY_COMPARATOR.compare` calls `compare(o1, o2)` (itself) instead of `ByteArrayUtils.compare(o1, o2)`, causing guaranteed `StackOverflowError` if invoked by any caller/consumer of `avldb`.
- **Minimal Remediation**:
  1. Add `MaxBlockSizeIncrease -> MaxBlockSizeMax` (or intended voted ceiling) to `Parameters.maxValues` (coordinating with mainnet current voted `maxBlockSize` if already above 1 MB).
  2. Change `BYTE_ARRAY_COMPARATOR.compare` to delegate to `ByteArrayUtils.compare(o1, o2)`.
