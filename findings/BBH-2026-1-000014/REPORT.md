# [BBH-2026-1-000014] `ledger`, `txinput_queue` & `txstore`: Historical `DayStores` Fan-Out, `txinput_queue` Admission/Pace/`mineSolutions` Gaps, and Deposit-Exempt Output Bounds

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000014` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L1`, `L5` (Admission Funnel, Storage Isolation & State-Bloat Prevention) |
| **Network Scope** | Pre-launch test network |

## Affected Code

- [`core/core_modules/txinput_queue/txinput_queue.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/txinput_queue/txinput_queue.go#L293-L298), [`L545-L586`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/txinput_queue/txinput_queue.go#L545-L586), [`L776-L785`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/txinput_queue/txinput_queue.go#L776-L785), [`L900-L937`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/txinput_queue/txinput_queue.go#L900-L937), [`L1142-L1175`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/txinput_queue/txinput_queue.go#L1142-L1175), [`L1354-L1367`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/txinput_queue/txinput_queue.go#L1354-L1367)
- [`txstore/days.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/txstore/days.go#L171-L194) (`DayStores.partForWrite`)
- [`ledger/sdeposit.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/sdeposit.go#L62-L67), [`ledger/transaction/node_policy.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/transaction/node_policy.go#L34-L44), [`ledger/def/upgrade9.easyfl`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/def/upgrade9.easyfl#L347-L385)

## Root Cause

1. **Historical `DayStores` fan-out (`txinput_queue.go:293-298`, `days.go:171-194`)**: The lower-bound slot check in `fromPeer` only drops old *sequencer* transactions; unsolicited non-sequencer transactions stamped with arbitrary historical slots reach `DayStores.partForWrite`, opening separate BadgerDB instances (caches, memtables, FDs) under exclusive `d.mu.Lock()` for every historical day.
2. **`TxInputQueue` admission & rate-limit gaps**:
   - `checkSenderPace` inserts `q.txSenders[holderID]` at line 936 *before* `validateMineTransit` runs at line 574.
   - `tsRingBuffer` retains only `keepTimestamps = 4` entries, so cycling 5 timestamps spaced by `minAllowedDiff` passes indefinitely.
   - `shouldAttachSequencer` (line 776) exempts `!isBranch && txTicks < latestAttachedTimestamp` from `MaxConcurrentAttachers()`.
   - Pre-Upgrade-6 VRF mining transactions enter `q.mineSolutions` (`firstCopyOfMineSolution`) which only prunes when `slot > q.mineSolutionsSlot`, never pruning once live mining uses `MineWorkIsTxID()`.
3. **Deposit-exempt output state-bloat hardening (`sdeposit.go:62`, `node_policy.go:34`, `upgrade9.easyfl:347`)**: `MinimumStorageDeposit` returns `0` for `sendWithDeadline` and `tagAlong` regardless of output byte size (up to `MaxOutputSize = 8192`) or extra constraints at slots 3–4 (e.g., an unspendable constraint or `returnToSender(u64/MaxUint64)` which lacks `$0 <= selfTokenBalanceValue` and never steps aside after `cleanupSlots`).

## Defensive Remediation

- Reject unsolicited non-sequencer transactions older than the retention window and enforce a purge floor inside `DayStores.partForWrite`.
- Run `validateMineTransit` before inserting `txSenders[holderID]`, replace `tsRingBuffer` with a per-sender token bucket / per-slot counter, cap concurrent attachers across all branches/non-branch txs, and prune `mineSolutions` by `ledger.TimeNow().Slot` with a hard size bound.
- Restrict storage-deposit exemption to plain bounded-size layouts, and cap `returnToSender($0)` by `selfTokenBalanceValue` while stepping aside after `cleanupSlots`.
