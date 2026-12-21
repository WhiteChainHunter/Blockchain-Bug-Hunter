# [BBH-2026-1-000013] `core` & `api`: Concurrency Panics/Deadlocks (`IsConsumedInThePastPath`, Recursive `RLock`, `OnExitOnce`, `Branches`) and Oracle API Prefix Resolution Failures

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only root-cause analysis and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000013` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L2`, `L4`, `L5` (Concurrency Safety & Oracle API Resolution) |
| **Network Scope** | Pre-launch test network |

## Affected Code

- [`sequencer/v3/own_milestones.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/own_milestones.go#L116-L135) (`IsConsumedInThePastPath`)
- [`core/attacher/attacher.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/attacher/attacher.go#L259-L303) (`attachVertexNonBranch`), [`core/vertex/vid.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/vertex/vid.go#L912-L950) (`WrappedTx.String`), [`sequencer/v3/sequencer.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/sequencer/v3/sequencer.go#L382-L387) (`onExit`)
- [`core/core_modules/branches/branches.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/branches/branches.go#L406-L420) & [`L756-L785`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/core_modules/branches/branches.go#L756-L785)
- [`api/server/oracle.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/oracle.go#L39-L82) & [`L171-L176`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/api/server/oracle.go#L171-L176)

## Root Cause

1. **Nil map assignment panic in `Sequencer.IsConsumedInThePastPath` (`own_milestones.go:130-132`)**: After releasing `ownMilestonesMutex` during Phase 2 trie I/O, Phase 3 executes `seq.ownMilestones[ms].consumed.Insert(oid)` without checking whether `ms` is present in `seq.ownMilestones` (absent on LRB/Phase-2 re-anchor tips or concurrent `purgeOwnMilestones` deletion), panicking with `assignment to entry in nil map` and terminating the sequencer.
2. **Recursive `sync.RWMutex` `RLock` & `OnExitOnce` deadlocks**:
   - `attacher.go:259 -> 303`: calls `vid.BaselineBranch()` (acquiring `vid.mutex.RLock()`) while already inside `vid.RUnwrap`.
   - `vid.go:912 -> 950`: `WrappedTx.String()` calls `vid.GetTxStatus()` instead of `vid.GetTxStatusNoLock()` inside `vid.RUnwrap`.
   - `sequencer.go:382-387 -> 986-993`: holds `onCallbackMutex.RLock()` while invoking `seq.onExit()`, which calls `onCallbackMutex.Lock()` when `OnExitOnce` was registered `>= 2` times.
3. **`Branches` commit/cleanup concurrency flaws (`branches.go:406-420, 756-785`)**: `_cleanupBranches` does not skip entries in `b.committing` (risking nil `bd.BranchData.Root` write under un-deferred `b.mutex.Lock()`), `close(ch)` / `delete(b.committing, branchID)` are not deferred, and mutating `bd.BranchData.Root` in place races with concurrent readers holding `*multistate.BranchData` pointers from `Get()`.
4. **Oracle API whole-branch failure on ephemeral sequencers & prefix cache misattribution (`api/server/oracle.go:39-82, 171-176`)**:
   - A sequencer chain originated, declaring a top-ranked oracle key, and discontinued within the same slot enters `od.Dictionary` via `DAGDeltaValues` yet never exists in any committed branch state. `prefixCache.resolve` finds `len(found) == 0 != 1` and fails the entire `/api/v1/get_oracle_data` response for that branch.
   - Similarly, a 64-bit prefix collision (birthday bound $2^{32}$) either fails resolution (`len(found) == 2`) or, if `C1` was cached before `C2 > C1` declared, serves `C1`'s identity/capital under sliding 24h TTL for `C2`'s committed value.

## Defensive Remediation

- Check `if entry, ok := seq.ownMilestones[ms]; ok && entry.consumed != nil` in `IsConsumedInThePastPath`.
- Use `GetBaselineBranchIDNoLock()` in `attacher.go:303`, `GetTxStatusNoLock()` in `vid.go:950`, and copy `fn := seq.onExit` outside `RLock` in `sequencer.go:382`.
- Skip `b.committing` entries in `_cleanupBranches`, defer `close(ch)` + cleanup, and copy `*multistate.BranchData` when assigning `Root`.
- Populate oracle prefix mappings from full 24-byte `ChainID`s during `wrapup.go` (or degrade gracefully per-entry rather than failing the whole branch response).
