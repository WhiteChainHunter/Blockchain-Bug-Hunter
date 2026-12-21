### Summary

While reviewing `core/` at `v1.9.6` (`a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945`), we found unprotected `uint32` slot subtraction underflows on backward clock skew plus a flag typo in `tippool`:

- **Reference ID**: `BBH-2026-3-000005` (`S3` — Low)
- **Full Advisory & Test**: [Blockchain-Bug-Hunter / `BBH-2026-3-000005`](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main/findings/BBH-2026-3-000005/REPORT.md)

### Root Cause

1. **`uint32` slot underflow in `memdag`** ([`core/memdag/memdag.go#L345`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/memdag/memdag.go#L345)):
   - `pastTTL := slotNow-slotWhenAdded > vertexTTLSlots` wraps to `~4.29e9` if local NTP steps backward by `>= 1` slot (`slotNow < slotWhenAdded`), falsely marking recent vertices as expired.

2. **`uint32` slot underflows in `forward_sync`** ([`core/core_modules/forward_sync/sync.go#L412`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L412), [`#L511`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L511), [`#L520`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L520), [`#L709`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L709)):
   - `currentSlot - healthySlot > maxSyncSlotsBehind()` (and `currentSlot - common`, `currentSlot - oldest.Slot()`) underflows when local wall clock lags the committed frontier by 1 slot, falsely triggering `s.refuseSync(...)`. `sync.go` already defines `saturatingSub` for safe subtraction.

3. **`LastBranchTxID` overwritten by non-branch milestones in `tippool`** ([`core/core_modules/tippool/tippool.go#L147`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/tippool/tippool.go#L147)):
   - `if vid.IsSequencerTransaction()` updates `seqData.LastBranchTxID` instead of `if vid.IsBranchTransaction()`.

### Isolated Offline Reproduction

```go
// In package tippool:
branchTxID := base.RandomTransactionID(true, 2, base.T(10, 0))
nonBranchTxID := base.RandomTransactionID(true, 2, base.T(10, 12))
tips.updateLatestSequencerData(vertex.WrapTxID(branchTxID), seqID)
tips.updateLatestSequencerData(vertex.WrapTxID(nonBranchTxID), seqID)
// Observed: *tips.latestSequencerData[seqID].LastBranchTxID == nonBranchTxID (expected branchTxID)
```

### Suggested Fix

- Guard `slotNow > slotWhenAdded && slotNow-slotWhenAdded > vertexTTLSlots` in `core/memdag/memdag.go:345`.
- Use `saturatingSub` at `core/core_modules/forward_sync/sync.go:412, 511, 520, 709`.
- Change `vid.IsSequencerTransaction()` to `vid.IsBranchTransaction()` in `core/core_modules/tippool/tippool.go:147`.

---
*Submitted constructively by [WhiteChainHunter / Blockchain-Bug-Hunter](https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter).*
