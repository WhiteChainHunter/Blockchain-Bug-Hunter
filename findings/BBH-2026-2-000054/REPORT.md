# [BBH-2026-2-000054] z0-wallet: unchecked RPC arithmetic and pre-PoW unbounded follow_fork header buffering allow public-node crash/OOM

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000054` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-wallet/src/light.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/light.rs#L454) — unchecked height/count arithmetic
- [`crates/z0-wallet/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/node.rs#L453) — unbounded response handling
- [`crates/z0-wallet/src/headers.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/headers.rs#L440-L450) — `follow_fork` pre-PoW header accumulation
- [`crates/z0-wallet/src/headers.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/headers.rs#L658) — unchecked header arithmetic
- [`crates/z0-wallet/src/send.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/send.rs#L392) — unchecked RPC response arithmetic

## Root Cause & Invariant Violation

Light-wallet RPC parsing performs unchecked integer arithmetic on untrusted RPC fields (panicking under release `overflow-checks = true`) and buffers arbitrary-length header sequences in `follow_fork` prior to verifying PoW.

## Impact

A malicious public RPC node can remotely crash or OOM connected light wallets.

## Offline Verification

Verified directly at `light.rs:454`, `node.rs:453`, `headers.rs:440-450, 658`, and `send.rs:392`.

## Defensive Remediation

Use checked arithmetic on all RPC-derived fields and cap/verify header PoW incrementally inside `follow_fork`.
