# [BBH-2026-3-000057] z0-ledger: inverted !p.bond_forfeit guard skips session-key ejection on kind 4 slashing

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000057` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | No (feature-gated / defense-in-depth) |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-ledger/src/stake.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/stake.rs#L1858) — inverted `!p.bond_forfeit` guard

## Root Cause & Invariant Violation

An inverted boolean guard (`!p.bond_forfeit`) skips session-key ejection on kind 4 slashing precisely when `bond_forfeit` is enabled.

## Impact

Allows a slashed bond's session key to remain active longer than intended once `bond_forfeit` activates.

## Offline Verification

Verified directly at `crates/z0-ledger/src/stake.rs:1858`.

## Defensive Remediation

Remove the erroneous negation so session-key ejection executes consistently on kind 4 slashing.
