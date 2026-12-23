# [BBH-2026-2-000310] traidag/daa: asymmetric zero-block non-decay (contribution(0) == 0) combined with 4x FULL_RUN_EXTRA_GAIN enables prolonged difficulty freeze and throughput starvation after hashrate spikes

> **Resolution Status — False Positive (By Design for PoUW)**: Closed as `false_positive`. Upstream confirmed on [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) that the asymmetric zero-block non-decay behavior in `traidag/daa` is intentional by design to support the upcoming Proof of Useful Work (PoUW) architecture.

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000310` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L1, L3` |
| **Mainnet Reachable** | Yes |
| **Lifecycle Status** | `false_positive` *(Intentional DAA behavior for upcoming PoUW system)* |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag/src/daa/target.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/daa/target.rs#L14) (`L14, L96-L130`) — `FULL_RUN_EXTRA_GAIN = 3` (4x upward hardening) vs. `contribution(0) == 0` (zero downward decay on empty anchors)
- [`crates/traidag/src/daa/controller.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/daa/controller.rs#L241-L340) (`L241-L340`) — Per-cut error accumulation and full-run extra gain trigger
- [`crates/primitives/src/params/consensus.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/primitives/src/params/consensus.rs#L4) (`L4, L43-L59`) — Mainnet DAA parameters (`half_life_blocks = 22_500`, target `125`, cap `250`)

## Root Cause & Invariant Violation

Consecutive full anchors (`250` registered blocks vs. `125` target) apply `(1 + 3) = 4x` hardening (`-500` error/cut, doubling difficulty every 45 cuts / 112.5s), whereas empty anchors (`0` blocks) contribute zero downward adjustment (`contribution(0) == 0`) and relaxation requires `>= 182` non-empty anchors per halving.

## Impact

After a transient rented-GPU hashrate burst drives difficulty orders of magnitude above honest baseline hashrate, empty cuts no longer relax difficulty, causing multi-day transparent-tx throughput and miner-reward starvation (or indefinite freeze if baseline hashrate drops to zero).

## Defensive Remediation

Introduce bounded idle difficulty decay after `K` consecutive empty anchors toward a conservative floor target above `maximum_target`, and/or damp `FULL_RUN_EXTRA_GAIN` so recovery time stays bounded in wall-clock time.
