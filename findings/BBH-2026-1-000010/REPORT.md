# [BBH-2026-1-000010] `sequencer/v3`: Holdback / `lateBranches` Policy Bypassed by Move #2 `RanksAtLeast` Override, 2-Branch Threshold, Non-Sequencer Wrapper, and Tippool Shadowing

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000010` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L3` (Sequencer v3 Fork-Choice & Withholding Defense) |
| **Network Scope** | Pre-launch test network |

## Affected Code

- [`sequencer/v3/factory/rank.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/factory/rank.go#L93-L103) (`RanksAtLeast`)
- [`sequencer/v3/factory/branch_policy.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/factory/branch_policy.go#L371-L374) & [`L410-L436`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/factory/branch_policy.go#L410-L436) (`lateBranches`, `prevSlotMilestones`)
- [`sequencer/v3/factory/first_move.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/factory/first_move.go#L141-L195) (`FirstMove`)
- [`sequencer/v3/lazy.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/lazy.go#L72-L77) (`entryOnPreferredBranch`)

## Root Cause

Four interacting defects at `v1.9.6` prevent the Sequencer v3 `lateBranches` / holdback policy from taking effect:

1. **Move #2+ re-anchor nullifies Move #1 `passOverPolicy`**: `v1.9.5` limited `passOverPolicy` to Move #1, expecting honest Move #1 coverage on `B_honest` to outrank a passed-over branch `B_late`. Under Upgrade 9, however, `RanksAtLeast` (`rank.go:93-103`) ignores coverage `v1/v2` whenever `b1 != b2` and delegates unconditionally to `BranchPreferred(b1, b2)`, causing Move #2+ to re-anchor onto `B_late`.
2. **Mathematical no-op for 2-branch slots (`branch_policy.go:372`)**: `if 2*len(held[ms]) >= len(branches) { continue }`. When `len(branches) == 2`, every milestone held by `1` branch satisfies `2*1 >= 2`, so `lateBranches` can never flag any branch in a 2-branch slot.
3. **1-hop non-sequencer wrapper invisibility (`branch_policy.go:425`)**: `prevSlotMilestones` only pushes vertices where `d.IsSequencerTransaction() && !d.IsBranchTransaction()`, missing withheld milestones consumed through an intermediate non-sequencer transaction.
4. **Tippool shadowing at Move #1 (`first_move.go:170-195`) & grace stall (`first_move.go:141-144`)**: Because `tippool` keeps only the latest milestone per sequencer, an early non-branch milestone on `B_late` replaces `B_late` in `candidates`, dropping `B_late` from `candidateBranches` so `passOver(br)` never matches; meanwhile `setPreferredBranch` runs before `passOverPolicy`, stalling `FirstMoveReady()` for `firstMoveGraceTicks`.

## Defensive Remediation

- Persist passed-over branches for the slot and demote them inside `BranchPreferred` / `RanksAtLeast`, setting `preferredBranch` after filtering.
- Collect slot branches from `Branches()` / candidate baselines rather than only bare branches in `tippool`.
- Fix the `len(branches) == 2` check in `lateBranches`, and traverse bounded non-sequencer edges in `prevSlotMilestones`.
