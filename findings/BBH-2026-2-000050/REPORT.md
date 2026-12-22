# [BBH-2026-2-000050] z0-stake / z0-ledger: session-key front-running neutralizes honest stakers' voting weight with 1000:1 leverage

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000050` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-stake/src/attest.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-stake/src/attest.rs#L450-L453) — session-key registration binding
- [`crates/z0-ledger/src/finality.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/finality.rs#L738-L742) — duplicate `key_id` rejection

## Root Cause & Invariant Violation

Session-key uniqueness is enforced globally per `key_id` without binding `key_id` to the registering bond's commitment or nullifier, allowing a tiny bond observing an honest registration in the mempool to front-run the same `key_id` and cause the larger bond's registration to be rejected.

## Impact

Once finality is active, an attacker with minimal stake (smallest denomination) can neutralize up to 1000x larger honest bonds' voting weight per period.

## Offline Verification

Verified directly at `crates/z0-stake/src/attest.rs:450-453` and `crates/z0-ledger/src/finality.rs:738-742`.

## Defensive Remediation

Derive or domain-separate `key_id` with the registering bond identifier/nullifier, or scope collision checks per `(bond, period)` rather than global `key_id`.
