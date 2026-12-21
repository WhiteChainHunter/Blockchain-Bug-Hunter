# Offline Verification — BBH-2026-1-000010

- **Target**: `lunfardo314/proxima @ a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`)
- **Method**: First-hand source verification of `sequencer/v3/factory/rank.go:93-103`, `branch_policy.go:371-374, 410-436`, and `first_move.go:141-195`.

## Key Observations Confirmed

1. For `len(branches) == 2` and `len(held[ms]) == 1`, `2*len(held[ms]) >= len(branches)` evaluates `2 >= 2` (`true`), skipping every milestone.
2. `prevSlotMilestones` skips non-sequencer dependencies (`d.IsSequencerTransaction() && !d.IsBranchTransaction()`).
3. `RanksAtLeast` returns `BranchPreferred(env, b1, b2)` whenever `b1 != b2`, ignoring `v1 >= v2`.
