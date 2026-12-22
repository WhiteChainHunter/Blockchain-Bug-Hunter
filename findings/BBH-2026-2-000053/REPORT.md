# [BBH-2026-2-000053] z0-wallet: missing or 'dev-native' verifier field silently transmits plaintext staking witness over RPC

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000053` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-wallet/src/stake.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/stake.rs#L607) — `dev_native` defaulting to `true` when `verifier` is absent
- [`crates/z0-wallet/src/stake_prover.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/stake_prover.rs#L170-L172) — plaintext witness fallback

## Root Cause & Invariant Violation

`z0-wallet/src/stake.rs:607` defaults `dev_native` to `true` when the node's JSON response omits `"verifier"` (or returns `"dev-native"`), silently causing the wallet to serialize and transmit the raw plaintext staking witness over RPC instead of generating a STARK proof.

## Impact

A malicious or misconfigured RPC endpoint can trick a mainnet wallet into leaking sensitive staking witness material in plaintext.

## Offline Verification

Verified directly at `crates/z0-wallet/src/stake.rs:607` and `crates/z0-wallet/src/stake_prover.rs:170-172`.

## Defensive Remediation

Fail closed (`dev_native = false` by default) and permit plaintext witness submission only when the user passes an explicit dev-only flag on a devnet profile.
