# [BBH-2026-1-000044] z0-node: ConflictWatch::watch_votes runs on zero-PoW rejected blocks under Mutex<Node> without floor/order/ejection checks

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000044` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L2, L5` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-node/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/node.rs#L1669-L1672) — `watch_votes` invocation before PoW rejection under `Mutex<Node>`
- [`crates/z0-node/src/conflict.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/conflict.rs#L118-L186) — `ConflictWatch::watch_votes` missing checks and `f.refused` latching

## Root Cause & Invariant Violation

`ConflictWatch::watch_votes` executes while holding the global `Mutex<Node>` even on blocks that fail PoW validation, and omits `stake_floor_met`, `source_slot < target_slot`, and ejected-key checks while latching rejected inputs into `f.refused`.

## Impact

Enables (1) false-positive permanent node halt by writing `finality-conflict.json` from invalid/below-floor votes, (2) permanent blinding of real conflict detection via `f.refused`, and (3) unauthenticated zero-PoW ML-DSA signature verification CPU freezes while holding `Mutex<Node>`.

## Offline Verification

Verified directly at `crates/z0-node/src/node.rs:1669-1672` and `crates/z0-node/src/conflict.rs:118-L186`.

## Defensive Remediation

Invoke `watch_votes` only after PoW validation (or verify ML-DSA signatures outside `Mutex<Node>`), enforce `stake_floor_met`, `source_slot < target_slot`, and key-ejection checks, and avoid latching unauthenticated invalid blocks into permanent `f.refused` state.
