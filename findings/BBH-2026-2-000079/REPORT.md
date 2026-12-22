# [BBH-2026-2-000079] noid_p2p: single-peer starvation of global 64 MiB OUTBOUND_RESPONSE_BUDGET_BYTES / ForkOriginTransfers and cross-topic GossipByteWindow block suppression

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000079` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_p2p/src/outbound_budget.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/outbound_budget.rs#L20) — global 64 MiB `OUTBOUND_RESPONSE_BUDGET_BYTES`
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L319-L344) — `MempoolSync` reserving worst-case 16 MiB pre-auth
- [`noid_p2p/src/fork_origin.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/fork_origin.rs#L214-L308) — 2 global `ForkOriginTransfers` slots with no per-peer cap or `is_dispatchable` check
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L7689-L7844) — unthrottled `HeaderSync` (~50,000x amplification)
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L484-L493) — shared `GossipByteWindow` across `topics.blocks` and `topics.txs` (`L6524-L6612`)

## Root Cause & Invariant Violation

1. Pre-auth `MempoolSync::Pull` and `ForkOriginSync` lack `sync_paths.is_dispatchable(peer)` and per-peer caps; 4 stalled `Pull` requests (4 × 16 MiB) or 2 stalled `ForkOrigin` requests pin 100% of `OutboundResponseBudget` for 30-45 s.
2. `topics.blocks` and `topics.txs` share one `64 MiB / 10 s` `GossipByteWindow`; 5 peers on 1 IP flooding `topics.txs` cause `topics.blocks` `HeaderAnnouncement`s to be dropped (`MessageAcceptance::Ignore`).

## Impact

Degrades block propagation across the mesh and prevents full/seed nodes from serving blocks, recursive terminals, snapshots, or fork origins to honest peers.

## Offline Verification

Verified directly at `outbound_budget.rs:20`, `fork_origin.rs:214-308`, and `network.rs:319-344, 484-493, 6524-6612, 7689-7844, 8869-8926`.

## Defensive Remediation

Require `is_dispatchable(peer)` and per-peer caps on all outbound serving handlers, reserve actual serialized bytes rather than 16 MiB upfront for `MempoolSync`, rate-limit `HeaderSync`, and give `topics.blocks` a dedicated `GossipByteWindow` independent of `topics.txs`.
