# [BBH-2026-1-000046] z0-node: single-IP exhaustion of global SERVE_QUEUE_BYTES deadlocks block serving and compact-block relay

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000046` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L1666-L1675) — `reserve_serving` global budget
- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L1954) — serving queue check
- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L3092) — writer queue backpressure

## Root Cause & Invariant Violation

`reserve_serving` enforces a single node-wide 256 MiB `SERVE_QUEUE_BYTES` ceiling without per-peer or per-IP quotas. Three slow/stalled connections from one IP can enqueue and pin >256 MiB of outbound block data indefinitely, causing `reserve_serving` to fail globally for all honest peers.

## Impact

A single IP can deadlock block sync (`GetBlocks`/`GetBlock`) and compact-block transaction reconstruction (`GetBlockTxs`) for every peer connected to the node.

## Offline Verification

Verified directly at `crates/z0-node/src/p2p.rs:1666-1675, 1954, 3092`.

## Defensive Remediation

Enforce per-peer and per-IP caps on reserved serving bytes (e.g., 16-32 MiB per peer) and disconnect peers whose outbound write queue stalls beyond a short deadline.
