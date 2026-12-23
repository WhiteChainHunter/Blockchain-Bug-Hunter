# [BBH-2026-1-000307] traidag/tsp2 + node/private_stage: Tsp2ArtifactError::Anchor misclassification in Tsp2AdmittedEnter::admit runs ML-DSA-65 checks before schedule limits and ignores invalid signatures with zero peer penalty

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000307` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L6, L7, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag/src/tsp2/classes/admission.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/tsp2/classes/admission.rs#L273-L308) (`L273-L308`) — `Tsp2AdmittedEnter::admit` maps witness/input-sum failures to `Tsp2ArtifactError::Anchor` and runs `verify_witnesses` before schedule `wire_bytes`/fee checks
- [`crates/node/src/chain/private_stage/admission.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/chain/private_stage/admission.rs#L146-L171) (`L146-L171`) — `classify_item` classifies `Tsp2ArtifactError::Anchor` as `Ignored` rather than `Invalid`
- [`crates/node/src/chain/private_stage/admission/verify.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/chain/private_stage/admission/verify.rs#L125-L181) (`L125-L181`) — Executes `Tsp2AdmittedEnter::admit` while holding the single global `self.stage.verification` mutex
- [`crates/node/src/p2p/swarm/runner/completion.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/runner/completion.rs#L620-L627) (`L620-L627`) — Only `Invalid` invokes `protocol_violation`; `Ignored` applies zero penalty and clears `fruitless` counters

## Root Cause & Invariant Violation

Violating `protocol/tsp2-enter-exit.md:178-179, 200-202`, `Tsp2AdmittedEnter::admit` invokes up to 10 ML-DSA-65 witness verifications before checking schedule `wire_bytes` and fee floors, and conflates cryptographic witness failures and input-sum mismatches with transient anchor errors (`Tsp2ArtifactError::Anchor`). `classify_item` maps `Anchor` to `Ignored`, preventing peer disconnection/banning while holding the single global `self.stage.verification` mutex.

## Impact

An unauthenticated zero-balance P2P peer can repeatedly induce victims to download ~1.1 MiB `PrivateEnter` payloads, perform Patricia UTXO lookups, acquire `self.stage.verification`, and execute ML-DSA-65 verifications with zero peer penalty, exhausting CPU/bandwidth and starving legitimate private relay and consensus `due` items.

## Defensive Remediation

1. Map `verify_witnesses`, `check_inputs_transaction`, `total != entered_atoms`, and suite/schedule mismatches to `Tsp2ArtifactError::Malformed` (or a dedicated `Invalid`-classified variant), reserving `Anchor` solely for missing/stale anchor lookup.
2. Validate schedule `wire_bytes` and fee floors prior to calling `inputs.verify_witnesses(...)`.
