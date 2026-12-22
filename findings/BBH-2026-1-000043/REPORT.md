# [BBH-2026-1-000043] z0-mining / z0-node: side_depth = 20 cap and PoW-only beats_tip discard stake-justified and finalized honest branches

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000043` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L1, L2` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-mining/src/chain.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/chain.rs#L905-L908) — `side_depth = 20` side-branch rejection
- [`crates/z0-mining/src/chain.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/chain.rs#L962-L971) — PoW-only `beats_tip` comparison
- [`crates/z0-node/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/node.rs#L1705-L1718) — fork-choice adoption path

## Root Cause & Invariant Violation

Side branches diverging more than `side_depth = 20` blocks (~10 minutes) behind the tip are dropped, and `beats_tip` compares cumulative PoW weight without elevating branches carrying higher stake-justified or stake-finalized checkpoints. This directly resolves Open Question #4 in `docs/threat-model.md`.

## Impact

Once stake finality is active, a >50% PoW adversary (or any >10-minute partition) causes nodes on the unfinalized higher-PoW branch to permanently drop and ignore the honest stake-finalized chain.

## Offline Verification

Verified directly at `crates/z0-mining/src/chain.rs:905-908, 962-971` and `crates/z0-node/src/node.rs:1705-1718`.

## Defensive Remediation

Incorporate justified/finalized checkpoint precedence ahead of raw PoW weight in `beats_tip`, and allow syncing/retaining checkpoint-attested forks beyond `side_depth = 20`.
