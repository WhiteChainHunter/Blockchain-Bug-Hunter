# [BBH-2026-2-000049] z0-node: relay_batches and submit_parent_headers read genesis chain.anchoring() instead of tip_registry()

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000049` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L4` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-node/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/node.rs#L1351) — `submit_parent_headers` reading genesis `chain.anchoring()`
- [`crates/z0-node/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/node.rs#L1486-L1500) — `Node::relay_batches` reading genesis `chain.anchoring()`

## Root Cause & Invariant Violation

`Node::relay_batches` and `submit_parent_headers` consult the static genesis `chain.anchoring()` configuration rather than the active governance-updated `tip_registry()`.

## Impact

If governance executes `DisableEntry`, templates continue embedding disabled parent chains and fail block validation across all 3 PoW families; if governance executes `AddChain`, parent headers for the new chain are never accepted or relayed.

## Offline Verification

Verified directly at `crates/z0-node/src/node.rs:1351, 1486-1500`.

## Defensive Remediation

Read active anchor chain definitions from `self.chain.ledger().tip_registry()` in both `relay_batches` and `submit_parent_headers`.
