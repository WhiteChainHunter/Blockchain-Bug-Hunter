# [BBH-2026-3-000005] `core`: Unprotected `uint32` Slot Subtraction Underflows on Clock Step-Back (`memdag`, `forward_sync`) and `tippool` `LastBranchTxID` Overwrite

> **Defensive Security Notice**: Verified offline with an isolated Go unit test and static trace against `lunfardo314/proxima` at commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`).

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000005` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L4` (Clock-Skew Resilience & Core Metadata Correctness) |
| **Mainnet Reachable (Remote)** | No (triggered by local NTP clock step-back or normal non-branch milestone arrival) |
| **Disclosure Mode** | `public_issue` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Clock-skew resilience and metadata correctness
- **Trigger Threshold**: Any local NTP backward clock adjustment of `>= 1` slot; and every non-branch sequencer milestone processed by `tippool`.
- **Estimated Exposure**: Local false forward-sync refusal / unnecessary memDAG TTL eviction; `LatestSequencerTipData.LastBranchTxID` continuously overwritten with non-branch milestone IDs.
- **Recommended Remediation Phase**: `Local-Patch`

## Affected Code

- [`core/memdag/memdag.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/memdag/memdag.go#L345)
- [`core/core_modules/forward_sync/sync.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L412), [`L511`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L511), [`L520`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L520), [`L709`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/forward_sync/sync.go#L709)
- [`core/core_modules/tippool/tippool.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/tippool/tippool.go#L144-L153)

## Root Cause

1. **Unprotected `uint32` slot subtraction in `memdag.go:345`**:
   - `pastTTL := slotNow-slotWhenAdded > vertexTTLSlots` underflows to `~4.29e9` whenever local NTP steps backward by `>= 1` slot (`slotNow < slotWhenAdded`), falsely flagging freshly added vertices as expired.
2. **Unprotected `uint32` slot subtractions in `forward_sync/sync.go:412, 511, 520, 709`**:
   - `currentSlot - healthySlot > maxSyncSlotsBehind()` (and `currentSlot - common`, `currentSlot - oldest.Slot()`) underflows when local wall clock lags the committed frontier by 1 slot, falsely triggering `s.refuseSync(...)` (or returning `false` in `StartupForkReachable` if an upstream source returns `oldest.Slot() > srcLRBID.Slot()`). Note that `forward_sync/sync.go` already defines `saturatingSub` for safe subtraction elsewhere in the same file.
3. **Wrong predicate in `tippool.go:147`**:
   ```go
   if vid.IsSequencerTransaction() {
       seqData.LastBranchTxID = util.Ref(vid.ID())
   }
   ```
   `updateLatestSequencerData` checks `vid.IsSequencerTransaction()` instead of `vid.IsBranchTransaction()`, causing every non-branch milestone to overwrite `LastBranchTxID`.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) and [`verification/repro_test.go`](./verification/repro_test.go). Offline `go test -v ./core/core_modules/tippool` confirms `LastBranchTxID` is overwritten by a non-branch milestone (`tick = 12`).

## Defensive Remediation

- Guard `slotNow > slotWhenAdded && slotNow-slotWhenAdded > vertexTTLSlots` in `core/memdag/memdag.go:345`.
- Use `saturatingSub` at `core/core_modules/forward_sync/sync.go:412, 511, 520, 709`.
- Change `vid.IsSequencerTransaction()` to `vid.IsBranchTransaction()` at `core/core_modules/tippool/tippool.go:147`.
