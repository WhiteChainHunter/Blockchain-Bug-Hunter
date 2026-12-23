# [BBH-2026-1-000201] p2p / network: unbounded 32 MiB gossip inboxes, pre-handshake 96 MiB allocations, non-deduplicated GetData amplification, and O(N^2) Peers directory lock-hold enable single-peer DoS/OOM

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000201` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L7005-L7022, L7300-L7339, L7395-L7403, L9674-L9689, L9914-L9952) — Unbounded 32 MiB gossip inboxes (`proof_gossip_inbox`, `offer_take_inbox`, `dispute_*_inbox`) and pre-handshake 32 MiB `read_message` allocation
- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L6938-L6963, L9614-L9638) — `MessageType::GetData` spawning unbounded tasks over non-deduplicated `txids` list
- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L8491-L8514) — `MessageType::Peers` inserting unbounded peers under shared `directory` mutex
- [`src/network.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/network.rs#L585-L618, L759-L805) — `PeerDirectory::insert_peer_hint_inner` O(N) linear scan per inserted peer

## Root Cause & Invariant Violation

(1) Gossip inboxes push raw up-to-32 MiB payloads into unbounded `Vec`s (drained only every 30s in `iriumd.rs:19554`). (2) `read_message` allocates `vec![0u8; len]` up to 32 MiB immediately after a 6-byte header even pre-handshake (~96 MiB peak per socket). (3) `MessageType::GetData` spawns an unbounded `tokio::spawn` per packet and iterates over an uncapped, non-deduplicated `payload.txids`, buffering cloned tx responses in a `Vec<Message>` (repeating one ~160 KB `BtcHeaderBatch` txid causes GB-scale RAM/bandwidth amplification). (4) `MessageType::Peers` inserts every entry from a 32 MiB frame into `PeerDirectory::records` where each insert linearly scans `self.records.keys()` (`O(N^2)`) under the shared mutex.

## Impact

A single unauthenticated peer can OOM-crash `iriumd`, amplify bandwidth >2,000x via `GetData`, or freeze peer networking on the `directory` mutex.

## Offline Verification

Verified directly in `src/p2p.rs:6938-7403, 8491-8514, 9614-9952` and `src/network.rs:585-805`.

## Defensive Remediation

Enforce strict per-message-type size caps (e.g., 64 KiB pre-handshake and for control/gossip messages); bound all gossip inboxes with per-IP rate limits; cap and deduplicate `GetData.txids` (streaming without buffering a full `Vec<Message>`); cap `PeerDirectory::records` and index normalized endpoints in a `HashSet`.
