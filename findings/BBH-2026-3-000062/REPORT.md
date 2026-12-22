# [BBH-2026-3-000062] z0-mining / z0-node: check_seal finality guard, MAX_DETACHED interior eviction, VotePool::batches prefix sizing, and U320 edge-case panics

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000062` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L1, L3, L5` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-mining/src/chain.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/chain.rs#L1170-L1205) — `Chain::check_seal` missing finality guard
- [`crates/z0-mining/src/chain.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/chain.rs#L1315-L1324) — `MAX_DETACHED` interior eviction orphaning descendants
- [`crates/z0-node/src/votes.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/votes.rs#L174-L179) — `VotePool::batches` omitting 4-byte count prefix in budget
- [`crates/z0-mining/src/big.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/big.rs#L136) — `U320::checked_shl` edge shift
- [`crates/z0-mining/src/big.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/big.rs#L173) — `U320::div_floor` edge cases

## Root Cause & Invariant Violation

Four correctness/hardening bugs: (1) `Chain::check_seal` lacks a finality guard and panics when invoked on blocks below finalized height; (2) `MAX_DETACHED` eviction can evict an interior header, orphaning its descendants; (3) `VotePool::batches` forgets the 4-byte count prefix when capping batch wire size; (4) `U320::checked_shl` and `U320::div_floor` have unchecked shift/divisor edge cases.

## Impact

Causes defensive panics, inefficient header-sync churn under detached-pool pressure, or slightly oversized vote batch frames.

## Offline Verification

Verified directly at `chain.rs:1170-1205, 1315-1324`, `votes.rs:174, 179`, and `big.rs:136, 173`.

## Defensive Remediation

Guard `check_seal` against finalized heights, evict leaves only in detached-header pruning, include the 4-byte count prefix in `VotePool::batches`, and guard `U320` edge inputs.
