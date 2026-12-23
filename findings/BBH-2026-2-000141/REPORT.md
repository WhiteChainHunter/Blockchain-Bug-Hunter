# [BBH-2026-2-000141] ltr-chain: non-atomic persistence in Chainstate::invalidate_block and missing failed-tip check in Chainstate::load leave FAILED|MANUAL block as active tip across restarts

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000141` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L3, L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-chain/src/chainstate.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-chain/src/chainstate.rs#L537-L570, L604-L613, L1554-L1592) — `invalidate_block` committing `FAILED|MANUAL` before flushing `META_BEST_BLOCK`; `load` not checking `tip().is_failed()`

## Root Cause & Invariant Violation

`invalidate_block` disconnects active blocks in memory only, commits `FAILED|MANUAL` via `mark_failed_from` in a separate redb transaction, and only flushes `META_BEST_BLOCK` inside `activate_best_chain` (when `unflushed >= flush_every_blocks`). On restart, `Chainstate::load()` never checks whether any block in `self.active` has `is_failed()`, and `rebuild_candidates()` filters `chainwork >= tip.chainwork`.

## Impact

A crash or I/O error mid-`invalidate_block` (or `flush_every_blocks > 1`) leaves an invalidated block permanently as the active tip across restarts.

## Offline Verification

Verified in `crates/ltr-chain/src/chainstate.rs:537-570, 604-613, 1554-1592`.

## Defensive Remediation

Flush `META_BEST_BLOCK` + UTXOs immediately after disconnecting in `invalidate_block`, and disconnect any `is_failed()` active tip during `Chainstate::open_with` after `load()`.
