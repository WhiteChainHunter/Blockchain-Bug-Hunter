# [BBH-2026-1-000073] noid_p2p: global 64 MiB INBOUND_RESPONSE_BUDGET_BYTES starvation and honest-peer mass eviction via MempoolSyncCodec slow-loris

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000073` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_p2p/src/inbound_budget.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/inbound_budget.rs#L19-L24) — process-global 64 MiB FIFO `Semaphore` shared by all inbound codecs
- [`noid_p2p/src/mempool_sync_codec.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/mempool_sync_codec.rs#L141-L156) — `read_request` reserving up to 303,495 bytes after reading 12 bytes with 30s timeout
- [`noid_p2p/src/peer_diversity.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/peer_diversity.rs#L26) — `MAX_PUBLIC_INBOUND_PEERS_PER_IP = 32`
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L4565-L4815) — `wedged_sync_peers` disconnecting honest peers stalled on FIFO semaphore
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L9558) — `MempoolSync(InboundFailure)` ignored with zero penalty

## Root Cause & Invariant Violation

`MempoolSyncCodec::read_request` runs inside libp2p's `ConnectionHandler` prior to `network_profile_sync`, reserves up to `303,495` bytes from the single process-global 64 MiB FIFO semaphore after reading just 12 bytes, and blocks on `io.read_exact` for up to 30 seconds with no idle timeout or `InboundFailure` penalty. 28 connections from 1 IP (`<= 32` per-IP cap) × 8 streams (`max_concurrent_streams`) reserve `67.98 MiB > 64 MiB` at ~90 B/s.

## Impact

Every honest inbound `ObjectSync`, `HistoryStepSync`, `StateSegmentSync`, `ManifestPageSync`, and `ForkOriginSync` response queues behind the exhausted FIFO semaphore, times out past 65s, and causes the victim to disconnect its own honest peers (`wedged_sync_peers`).

## Offline Verification

Verified directly at `noid_p2p/src/mempool_sync_codec.rs:141-156`, `inbound_budget.rs:19-24`, `peer_diversity.rs:26`, and `network.rs:4565-4815, 9558`.

## Defensive Remediation

Isolate `MempoolSync` into its own dedicated sub-budget separate from consensus sync codecs, enforce per-peer inbound byte caps and incremental read-progress timeouts, reject `MempoolSync` streams before `network_profile_sync`, and penalize/disconnect peers causing `InboundFailure` timeouts.
