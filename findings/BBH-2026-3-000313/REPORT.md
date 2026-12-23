# [BBH-2026-3-000313] traidag/tsp2: PrivateEnter frame decoder vs. schedule wire_bytes limit mismatch and unsorted input ordering before inputs_digest in wallet builder

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000313` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L6, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag/src/tsp2/profile.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/tsp2/profile.rs#L210) (`L210`) — `transfer_limits.wire_bytes = 1,103,546` sized for `Transfer` without funding tx
- [`crates/traidag/src/tsp2/classes/frame.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/tsp2/classes/frame.rs#L82-L110) (`L82-L110`) — `Tsp2EnterFrame::from_canonical_bytes` accepts frames up to `1,150,625` B that later fail schedule validation
- [`crates/traidag/src/tsp2/wallet/enter.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/tsp2/wallet/enter.rs#L145-L149) (`L145-L149, L195-L196`) — Computes `inputs_digest` from unsorted `plan.inputs` before `TransactionBody::new` fails with `InputOrder`

## Root Cause & Invariant Violation

`Tsp2EnterFrame::from_canonical_bytes` bounds proof and funding transaction sizes independently (accepting up to `1,150,625` B) rather than matching `profile.schedule()`'s `1,103,546` B cap, while `wallet/enter.rs` sorts only a temporary copy for duplicate checking and commits `inputs_digest` from unsorted `plan.inputs`.

## Impact

Oversized frames pass decoding only to be rejected later during admission, legal large multi-input funding transactions paired with near-max proofs can exceed the schedule cap, and callers passing unsorted outpoints fail with `InputOrder` only after costly STARK proof generation.

## Defensive Remediation

Enforce consistent total `wire_bytes` bounds at `Tsp2EnterFrame` decode time (sized for `ENTER`'s funding tx + proof) and sort `plan.inputs` canonically in `wallet/enter.rs` before computing `inputs_digest`.
