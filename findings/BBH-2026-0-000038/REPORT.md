# [BBH-2026-0-000038] z0-ledger: unverified denomination in Ledger::evidence_key corrupts W_elig and quorum accounting under bond_forfeit

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000038` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | No (feature-gated / defense-in-depth) |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-ledger/src/finality.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/finality.rs#L1385-L1399) — `Ledger::evidence_key` (`on_branch` shortcut)

## Root Cause & Invariant Violation

When `Ledger::evidence_key` processes a `VoteEvidence` forfeit record whose `(key_id, vote_nullifier, bond)` matches an `on_branch` registration `reg`, it skips proof verification and returns the transaction-supplied `r.denomination` directly without verifying `r.denomination == reg.denomination.atomic()`.

## Impact

Once `bond_forfeit` is activated on mainnet, a consensus-valid forfeit transaction can supply an arbitrary `u64` denomination. Downstream slashing/forfeit accounting subtracts or credits that untrusted denomination, allowing an attacker to drive `W_elig` to `0` (permanently halting finality), corrupt staking reward budgets, or manipulate the 2/3 finality quorum denominator.

## Offline Verification

Verified directly at `crates/z0-ledger/src/finality.rs:1385-1399` and cross-checked with callers of `evidence_key` in `z0-ledger`.

## Defensive Remediation

Verify `r.denomination == reg.denomination.atomic()` (returning a consensus rejection on mismatch) and return canonical `reg.denomination.atomic()` directly from ledger state whenever taking the `on_branch` path.
