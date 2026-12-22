# [BBH-2026-1-000045] stark-backend / z0-node: pre-validation log_height shift overflow, assumed_valid overflow, and missing Drop guard leak zombie peers without banning

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000045` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L5, L7` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`stark-backend/crates/stark-backend/src/proof.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/proof.rs#L592-L599) — `Proof::decode_with_links` calling `zk_layout_from_preamble` pre-shape-check
- [`stark-backend/crates/stark-backend/src/decode.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/decode.rs#L139) — unbounded `log_height` decode
- [`stark-backend/crates/stark-backend/src/decode.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/decode.rs#L520) — `Proof::decode_using_vk` calling `zk_layout_from_preamble` pre-shape-check
- [`stark-backend/crates/stark-backend/src/zk/protocol.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/zk/protocol.rs#L143-L146) — `ZkLayout::new` unchecked shift/sum
- [`crates/z0-node/src/node.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/node.rs#L243-L246) — `assumed_valid` `i + 32` `usize` overflow
- [`crates/z0-node/src/p2p.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/p2p.rs#L3133-L3141) — `start_peer` missing RAII `Drop` guard for `peers.retain`/`drop_sync_lead`

## Root Cause & Invariant Violation

Two independent pre-validation panics under `[profile.release] overflow-checks = true` unwind `serve_peer` before misbehavior scoring:
1. **`log_height` shift/sum overflow**: `decode_trace_vdata` accepts arbitrary `u32` `log_height`, and both `Proof::decode_with_links` (active mainnet suite 3 `pa2-d2g-pqzk` via `keccak-gkr`) and `Proof::decode_using_vk` (all `zk` suites) invoke `ZkLayout::new` before `verify_proof_shape`, panicking at `(t.num_interactions as u64) << t.log_height.max(l_skip)` for `log_height >= 64`.
2. **`assumed_valid` `usize` overflow**: `node.rs:243-246` overflows `i + 32` at `height = 1 << 59` via `Msg::Blocks`.
3. **Missing RAII cleanup in `start_peer`**: `p2p.rs:3133-3141` drops `_slot` (freeing the IP connection slot) on unwind, but skips `peers.retain` and `drop_sync_lead`, leaving dead `Peer` entries, sockets, and blocked writer threads leaked permanently without banning the peer.

## Impact

An unauthenticated remote peer can reconnect indefinitely, exhausting node memory/FDs/threads with zombie peers and potentially wedging `sync_lead` on a dead peer ID.

## Offline Verification

Verified offline via isolated Rust unit test (`cargo test -p openvm-stark-sdk --features zk`) invoking `ZkLayout::new` with `log_height = 64`: confirmed deterministic panic at `crates/stark-backend/src/zk/protocol.rs:145:22` (`attempt to shift left with overflow`). `assumed_valid` (`node.rs:243-246`) and missing RAII cleanup (`p2p.rs:3133-3141`) were verified directly in source.

## Defensive Remediation

1. Validate `log_height <= vk.params.l_skip + vk.params.n_stack` inside `decode_trace_vdata`/`decode_preamble` and convert `ZkLayout::new` to checked arithmetic.
2. Use `checked_add` / range checks in `assumed_valid`.
3. Wrap `peers.retain` and `drop_sync_lead` in a RAII `Drop` guard inside `start_peer`.
