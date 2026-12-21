# Offline Verification — BBH-2026-2-000001

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Method**: First-hand line-by-line control-flow audit + deterministic `uint64` wraparound check.

## Control-Flow Trace

1. `proxi/node_cmd/mkchain.go`:
   - Line 57: `glb.YesNoPrompt("proceed?:", ...)` confirms `onChainAmount` and `feeAmount`.
   - Lines 67–71: if `onChainAmount == 0` and `totalInputs = 100 < feeAmount = 500`, `onChainAmount = uint64(100) - uint64(500) = 18446744073709551216`; then `onChainAmount + feeAmount = uint64(100)`, so `totalInputs >= onChainAmount+feeAmount` evaluates `100 >= 100` (`true`), bypassing the assertion.
   - Line 150: `onChainAmount += glb.DustChange(...)` runs after confirmation without checking whether `target == walletData.Account`.
2. `proxi/node_cmd/send.go`:
   - Lines 248–253: `YesNoPrompt` confirms small `feeAmount`.
   - Line 361: `tagAlongFee += glb.DustChange(...)` adds up to `deposit - 1` motes after confirmation without re-checking `tag_along.max_fee`.
   - Same post-prompt pattern verified at `proxi/node_cmd/fund.go:95,152` and `proxi/node_cmd/foundry/create.go:208,241`.
3. `proxi/node_cmd/delegate/topup.go` & `amount.go`:
   - `topup.go:158` (`target.HasRoomFor(amount)`) runs before `topup.go:187` (`amount += glb.DustChange(...)`).
   - `amount.go:52-54` parses `args[0]` via `strconv.Atoi` and casts negative values to `uint64`; `amount.go:71` (`assertRoomFor`) and `amount.go:74` (`estimateDelegation`) run before `amount.go:118` (`amount += glb.DustChange(...)`).
