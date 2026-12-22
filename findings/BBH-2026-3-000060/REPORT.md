# [BBH-2026-3-000060] z0-node: infinite zero-payload continuation records bypass transport message cap and pin reader threads

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000060` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-node/src/transport.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/transport.rs#L433-L464) — encrypted frame reassembly loop

## Root Cause & Invariant Violation

The transport frame reassembly loop enforces `max` only on cumulative plaintext payload bytes without capping the number of continuation frames or requiring non-zero payload per continuation record (`flag = 0, len = 17`).

## Impact

A peer can stream infinite zero-payload continuation frames, pinning the reader loop and burning AEAD CPU indefinitely without advancing message size.

## Offline Verification

Verified directly at `crates/z0-node/src/transport.rs:433-464`.

## Defensive Remediation

Require non-empty payload on every continuation frame (`flag == 0`) and enforce a strict maximum frame count per message.
