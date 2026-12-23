# [BBH-2026-1-000306] node/p2p/swarm/relay: unpenalized inbound PeerMessage::Cut (Position::Ahead) starves singleton cut_apply semaphore, contends on EngineLock::read, and mutates observe_remote pre-verification

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000306` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L7, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/node/src/p2p/wire/messages.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/wire/messages.rs#L143) (`L143`) — Inbound wire tag `4` (`PeerMessage::Cut`) accepted on `PeerLane::Relay` though honest nodes propagate cuts via `CutInventory` + `GetCuts`
- [`crates/node/src/p2p/swarm/relay/lane.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/relay/lane.rs#L266-L314) (`L266-L314`) — Mutates `session.observe_remote` prior to verification and acquires singleton `work.cut_apply` permit
- [`crates/node/src/p2p/swarm/runner.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/runner.rs#L95) (`L95`) — `MAX_BLOCKING_CUT_APPLY_WORK = 1` shared with sync cut planning and installation
- [`crates/node/src/p2p/host/serving.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/host/serving.rs#L74-L94) (`L74-L94`) — `check_ahead_cut` performs RocksDB reads and ML-DSA-65 verification while holding `EngineLock::read`
- [`crates/node/src/p2p/swarm/runner/completion.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/runner/completion.rs#L409-L444) (`L409-L444`) — `AheadCut::Refused` applies zero peer penalty and clears `direct_cuts` (identical omission in `ahead_probe.rs:331-337`)

## Root Cause & Invariant Violation

Inbound `PeerMessage::Cut` frames with `height > local_head + SYNC_GRACE_CUTS` (20) mutate `session.observe_remote` before certificate verification, consume the singleton `work.cut_apply` permit shared with sync cut installation, hold `EngineLock::read` across RocksDB committee lookups and detached ML-DSA-65 signature checks (with writer priority disabled by default), and return `Ok(LiveCutOutcome::Ahead(AheadCut::Refused))` without triggering `protocol_violation` or disconnecting the sender.

## Impact

Any unauthenticated P2P peer (under `RelayBudget = 8,096` req/60s per connection and up to 8 connections/IP) can persistently monopolize `work.cut_apply` to starve syncing nodes, contend with local `EngineLock` writers, and spoof remote tip heights without ever being penalized or disconnected.

## Defensive Remediation

1. Reject or retire unused inbound `PeerMessage::Cut` frames on `PeerLane::Relay`.
2. Never call `session.observe_remote` prior to certificate verification; treat `AheadCut::Refused` as a `protocol_violation` in both `completion.rs` and `ahead_probe.rs`; drop `EngineLock::read` before detached ML-DSA-65 verification; and isolate untrusted ahead-cut verification from the sync `cut_apply` permit.
