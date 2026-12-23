# [BBH-2026-2-000311] traidag-storage/bootstrap: BootstrapContinuation 1 GiB limit (RETENTION_CONTINUATION_BYTES) exhausted by ~550-850 distinct stake exit checkpoints per epoch, breaking snapshot export

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000311` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L5, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag-storage/src/rocks/bootstrap/stake_sources.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag-storage/src/rocks/bootstrap/stake_sources.rs#L50-L113) (`L50-L113`) — `stake_read_states` emits a distinct `ExitCheckpoint` for every unique `reward_exit_height` in the epoch
- [`crates/traidag-storage/src/rocks/bootstrap/export.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag-storage/src/rocks/bootstrap/export.rs#L320-L371) (`L320-L371, L471-L489`) — Packs full `RawCertifiedCutRecord` (~1.08–1.66 MiB on 256-validator committee, including unverified `AvailabilityReceipt`) per exit height
- [`crates/node/src/chain/snapshots/limits.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/chain/snapshots/limits.rs#L28-L31) (`L28-L31`) — `RETENTION_CONTINUATION_BYTES = 1024 * MEBIBYTE`
- [`crates/node/src/p2p/swarm/runner/packages.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/runner/packages.rs#L322-L348) (`L322-L348`) — 30-second infinite retry loop re-spooling full state on every export failure

## Root Cause & Invariant Violation

Every distinct stake exit height within a 24-hour epoch (`34,560` cuts) triggers embedding a full `RawCertifiedCutRecord` (`~1.08–1.66 MiB` under a 256-validator committee) into `BootstrapContinuation`. Alongside ~105–155 MiB baseline anchors, ~550–850 distinct exit heights exceed `RETENTION_CONTINUATION_BYTES` (1 GiB), failing snapshot export with `BootstrapContinuationError::ByteLimit`.

## Impact

Causes every node to fail epoch-end snapshot export, stall pruned-node retention progression, degrade fast snapshot-bootstrap for new nodes, and enter a 30-second retry loop repeatedly scanning and spooling the entire state to disk for the next 24 hours.

## Defensive Remediation

Snapshot the open pool's `accrued_atoms: u128` directly into `StakePositionRecord` (or `SettlementState`) when `Unbond`/`Exit` executes to eliminate historical `ExitCheckpoint` cut records from `BootstrapContinuation` (short-term: omit unverified `AvailabilityReceipt`/`ParentPrecommitReceipt` from exit checkpoints).
