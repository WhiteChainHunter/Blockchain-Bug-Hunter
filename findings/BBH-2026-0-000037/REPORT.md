# [BBH-2026-0-000037] z0-node: four unauthenticated P2P integer overflows under release overflow-checks = true poison global daemon locks

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000037` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`Cargo.toml`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/Cargo.toml#L76-L77) — `[profile.release] overflow-checks = true`
- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L2637-L2666) — `wanted` / `examine` (`h.height + OLD_ANNOUNCEMENT_DEPTH` holding `Mutex<Node>`)
- [`crates/z0-node/src/votes.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/votes.rs#L108) — `VotePool::admit` (`slot + 1` before `ledger.check_vote` holding `Mutex<Node>`)
- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L2522) — `learn` (`a.seen + ADDR_RELAY_FRESH` holding `addr_budgets` and `book`)
- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L1869) — `evict` (`p.tx.height() + BEHIND_BLOCKS` holding `last_eviction` and `peers` on accept thread)

## Root Cause & Invariant Violation

Root `Cargo.toml:76-77` enables `overflow-checks = true` in `[profile.release]`, so unchecked integer additions on peer-supplied `u64` fields panic in production binaries. Four unauthenticated P2P paths execute unchecked additions while holding critical shared `Mutex`es (whose subsequent `.lock().unwrap()` calls across all threads immediately panic on poison):
1. **`p2p.rs:2637, 2666`**: `h.height + OLD_ANNOUNCEMENT_DEPTH` on peer-supplied block-announcement height while holding `self.node.lock().unwrap()`.
2. **`votes.rs:108`**: `slot + 1` in `VotePool::admit` (invoked via `p2p.rs:3655` -> `node.rs:2012, 2273`) on peer-supplied vote target slot **before** `ledger.check_vote`, while holding `self.node.lock().unwrap()` — reachable even when staking finality is disabled.
3. **`p2p.rs:2522`**: `a.seen + ADDR_RELAY_FRESH` on peer-supplied `Addr` timestamp while holding `self.addr_budgets` and `self.book`.
4. **`p2p.rs:1869`**: `p.tx.height() + BEHIND_BLOCKS` on peer-advertised handshake height in `evict` while holding `self.last_eviction` and `self.peers` directly on the inbound accept thread.

## Impact

Any single unauthenticated TCP peer can deterministically panic a core P2P thread while holding `Mutex<Node>`, `self.peers`, or `self.book`, poisoning the lock and immediately halting or crashing the entire `z0d` daemon.

## Offline Verification

Verified offline via isolated Rust unit test (`cargo test -p z0-node`) invoking `z0_node::node::submit_stake` on a `Mutex<Node>` with a single `VoteBatch` having `target_slot = u64::MAX`: confirmed deterministic panic at `crates/z0-node/src/votes.rs:108:49` (`attempt to add with overflow`) and `shared.is_poisoned() == true` even with staking/finality disabled. The other three unchecked additions (`p2p.rs:2637, 2666, 2522, 1869`) were verified by direct source inspection under `[profile.release] overflow-checks = true`.

## Defensive Remediation

Replace every unchecked addition on peer-supplied fields with `saturating_add` / `checked_add` (`h.height.saturating_add(OLD_ANNOUNCEMENT_DEPTH)`, `slot.checked_add(1)`, `a.seen.saturating_add(ADDR_RELAY_FRESH)`, `p.tx.height().saturating_add(BEHIND_BLOCKS)`), and validate peer message field bounds prior to acquiring shared locks.
