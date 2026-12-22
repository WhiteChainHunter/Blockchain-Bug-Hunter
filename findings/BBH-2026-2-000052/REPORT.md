# [BBH-2026-2-000052] z0-wallet: premature prune_final in VoteDuty::step bypasses slashing-protection rollback detection

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000052` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-wallet/src/vote_duty.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/vote_duty.rs#L558-L586) — `VoteDuty::step` calling `prune_final` before rollback check

## Root Cause & Invariant Violation

`VoteDuty::step` invokes `prune_final` prior to checking monotonicity and surround-vote invariants against the persisted slashing-protection database, discarding history needed to catch rollback/equivocation conditions.

## Impact

Weakens local validator slashing protection and increases risk of accidental slashable votes.

## Offline Verification

Verified directly at `crates/z0-wallet/src/vote_duty.rs:558-586`.

## Defensive Remediation

Execute all slashing-protection monotonicity and surround-vote checks before calling `prune_final`, and retain a safety margin of finalized slots.
