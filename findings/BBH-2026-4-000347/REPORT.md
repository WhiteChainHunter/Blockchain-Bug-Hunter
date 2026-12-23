# [BBH-2026-4-000347] ergo-wallet (Storage Rent): 32-bit signed Int overflow in ErgoInterpreter.checkExpiredBox positive-wrap discount (3,436-4,096 byte boxes) & StorageRentClaimBuilder feeDust VLQ under-estimation

> **Defensive Security Notice**: Purely defensive white-box audit finding for `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df`). Reported via bundled upstream GitHub Issue [ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033). Contains only root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000347` (Local Audit Ref: `ERGO-33`) |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | `Yes` |
| **Upstream Channel** | `github_issue` ([ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033)) |

## Technical Details & Defensive Remediation

- **Exact Location & Symbols**:
  - `ergo-wallet/src/main/scala/org/ergoplatform/wallet/interpreter/ErgoInterpreter.scala:43` (`checkExpiredBox`: `val storageFee = params.storageFeeFactor * box.bytes.length`)
  - `src/main/scala/org/ergoplatform/mining/StorageRentClaimBuilder.scala:139-142, 203-214` (`buildClaim`)
- **Details**:
  1. At default mainnet `storageFeeFactor = 1,250,000` (`Int`) and `MaxBoxSize = 4096` (`Int`), `params.storageFeeFactor * box.bytes.length` overflows 32-bit signed `Int` for any box `>= 1,718` bytes:
     - For `1,718 <= size <= 3,435` bytes, `storageFee` wraps negative (already documented in `StorageRentClaimBuilder.scala:38-39, 139-141` as a known consensus-uncollectable quirk, though leaving such expired boxes permanently immune to storage rent / UTXO pruning).
     - Notably, for `3,436 <= size <= 4,096` bytes, `storageFee` wraps **positive** (e.g., at `3,436` bytes: `1,250,000 * 3,436 mod 2^32 = 32,704` nanoERG = `0.0000327 ERG` instead of `4.295 ERG`, a **99.999% rent discount**), which passes `storageFee > 0` in both `ErgoInterpreter` and `StorageRentClaimBuilder`.
  2. Separately, `StorageRentClaimBuilder.scala:203` computes `feeDust = dustLimit(p2pkCandidate(0L, minerTree, currentHeight), 0, parameters)` using value `0L` (1 VLQ byte) instead of `sweptFees` (up to 9 VLQ bytes). When `sweptFees` lies within `1–8 * minValuePerByte` above `feeDust`, the emitted `feeOutputs` box is larger than the `0L` mock and fails consensus rule `txDust`, invalidating the miner's assembled rent-claim transaction.
- **Minimal Remediation**:
  1. Address `storageFee` 64-bit arithmetic (`params.storageFeeFactor.toLong * box.bytes.length`) in a future protocol soft/hard-fork.
  2. In `StorageRentClaimBuilder.scala:203`, compute `feeDust` using `p2pkCandidate(sweptFees, minerTree, currentHeight)` at `outputIndex = finalClaimed.length.toShort`.
