# [BBH-2026-3-000148] ltr-p2p: unbounded Handler::txs_requested map with O(N) disconnect retain on the single P2P handler thread

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000148` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-p2p/src/handler.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-p2p/src/handler.rs#L145, L807) — `Handler::txs_requested` & O(N) `retain` in `on_disconnect`
- [`crates/ltr-p2p/src/handler/relay.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-p2p/src/handler/relay.rs#L138-L147) — `on_inv` inserting without per-peer or global cap

## Root Cause & Invariant Violation

`Handler::on_inv` inserts unknown txids into `txs_requested` with no per-peer or global cap, and `on_disconnect` scans the entire map linearly via `retain` on the single P2P thread.

## Impact

Sybil inbound connections can bloat `txs_requested` and induce P2P event-loop latency spikes on disconnect churn.

## Offline Verification

Verified in `handler.rs:145, 807` and `relay.rs:138-147`.

## Defensive Remediation

Cap in-flight tx requests per peer (e.g. 100) and globally (e.g. 5,000), indexing by `PeerId` for O(peer_inflight) disconnect cleanup.
