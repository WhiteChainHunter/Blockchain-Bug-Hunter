# [BBH-2026-2-000051] z0-stake: under-constrained leave_epoch and off-by-one leave_epoch_in_range inflate W_elig for an extra epoch

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000051` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-stake/src/unbond.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-stake/src/unbond.rs#L50-L61) — `leave_epoch` bounds
- [`crates/z0-stake/src/unbond.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-stake/src/unbond.rs#L155-L170) — `leave_epoch_in_range`

## Root Cause & Invariant Violation

`leave_epoch` validation and `leave_epoch_in_range` have an off-by-one upper bound allowing an unbonding bond to stay included in `W_elig` and `eligible_bonds` for one additional epoch beyond its intended exit window.

## Impact

Inflates `W_elig` across epochs, diluting honest stakers' per-epoch reward share and distorting quorum denominators.

## Offline Verification

Verified directly at `crates/z0-stake/src/unbond.rs:50-61, 155-170`.

## Defensive Remediation

Tighten the `leave_epoch_in_range` upper bound by one epoch and align unbond deactivation strictly with epoch eligibility accounting.
