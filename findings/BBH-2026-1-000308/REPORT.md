# [BBH-2026-1-000308] traidag/pos/inactivity: u8 overflow on ValidatorInactivityUpdate.newly_jailed permanently halts epoch boundary on a full 256-validator mainnet committee

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000308` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L1, L4` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag/src/pos/inactivity.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/pos/inactivity.rs#L33-L46) (`L33-L46, L95, L121-L126`) — `ValidatorInactivityUpdate.newly_jailed: u8` overflows at 256 jailed validators via `255_u8.checked_add(1)`
- [`crates/primitives/src/params/consensus.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/primitives/src/params/consensus.rs#L50-L61) (`L50-L61`) — `MAINNET.max_active_validators = 256`
- [`crates/traidag/src/pos/attendance_transition.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/pos/attendance_transition.rs#L167-L178) (`L167-L178`) — `ParentPrecommitReceipt::not_sampled()` is consensus-valid on sampled attendance heights

## Root Cause & Invariant Violation

When mainnet expanded active committees from 64 to 256 seats, attendance member counts widened to `u16`, but `ValidatorInactivityUpdate.newly_jailed` remained `u8` (maximum `255`). If all 256 eligible active validators fail attendance qualification in the same epoch — which can happen even while the chain stays live if `>= 4` of the 12 sampled heights emit valid `ParentPrecommitReceipt::not_sampled()` — incrementing `newly_jailed` on the 256th validator returns `Err(ValidatorInactivityError::MemberCount)`, aborting epoch transition instead of falling back to sitting-committee extension.

## Impact

Conditionally causes a permanent consensus halt at the epoch boundary once mainnet runs a full 256-validator eligible committee and all 256 miss attendance qualification in the same epoch.

## Defensive Remediation

Widen `ValidatorInactivityUpdate.newly_jailed` and the local counter in `apply_validator_inactivity` (`crates/traidag/src/pos/inactivity.rs:35, 44, 95`) from `u8` to `u16` (or `u32`).
