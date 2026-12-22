# [BBH-2026-1-000047] z0-ledger: non-deterministic local pruning vs bond_keys_from causes consensus split under bond_forfeit

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000047` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | No (feature-gated / defense-in-depth) |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-ledger/src/finality.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/finality.rs#L1053-L1059) — local history pruning
- [`crates/z0-ledger/src/finality.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/finality.rs#L1324-L1326) — `bond_keys_from` lookup
- [`crates/z0-ledger/src/finality.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-ledger/src/finality.rs#L1403-L1408) — forfeit validation path

## Root Cause & Invariant Violation

`bond_keys_from` queries historical key registrations that are subject to local pruning whose cutoff depends on node operational timing rather than a consensus-deterministic block height.

## Impact

Once `bond_forfeit` is enabled, nodes that pruned at different points will disagree on whether a `VoteEvidence` forfeit is valid, causing an unrecoverable consensus split.

## Offline Verification

Verified directly at `crates/z0-ledger/src/finality.rs:1053-1059, 1324-1326, 1403-1408`.

## Defensive Remediation

Tie session-key retention strictly to a deterministic consensus height rule (derived solely from chain height / finalized checkpoint slots) identical across every node.
