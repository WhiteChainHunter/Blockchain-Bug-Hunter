# [BBH-2026-3-000058] z0-ledger / z0-stake: claim == 0 rejection blocks session-key registrations once staking emission decays/ends

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000058` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-ledger/src/stake.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/stake.rs#L1712-L1718) — `claim == 0` rejection
- [`crates/z0-stake/src/attest.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-stake/src/attest.rs#L396-L406) — zero-claim attestation check

## Root Cause & Invariant Violation

Attestation validation rejects `claim == 0` unconditionally even when the transaction carries a required finality session-key registration.

## Impact

Breaks finality session-key registration once per-bond epoch rewards truncate to 0 or block emission ends.

## Offline Verification

Verified directly at `crates/z0-ledger/src/stake.rs:1712-1718` and `crates/z0-stake/src/attest.rs:396-406`.

## Defensive Remediation

Allow `claim == 0` when the computed reward share is legitimately zero or when the attestation registers a valid session key.
