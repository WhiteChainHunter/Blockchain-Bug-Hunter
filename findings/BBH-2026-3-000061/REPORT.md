# [BBH-2026-3-000061] z0-wallet: HttpNode default ureq redirect policy permits HTTPS downgrade and SSRF

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000061` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-wallet/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/node.rs#L85) — `HttpNode` `ureq::Agent` construction

## Root Cause & Invariant Violation

`HttpNode` uses `ureq`'s default redirect policy instead of disabling redirects (`.redirects(0)`).

## Impact

Allows an adversarial endpoint to redirect wallet RPC requests to internal/arbitrary URLs or downgrade TLS.

## Offline Verification

Verified directly at `crates/z0-wallet/src/node.rs:85`.

## Defensive Remediation

Configure `ureq::AgentBuilder` with `.redirects(0)` for all wallet and explorer RPC clients.
