# [BBH-2026-3-000088] noid_soundness / noid_gkr: parameter ledger discrepancies (omits FeedForward break, conflicting QROM bit targets, missing V2.1 third native class)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000088` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | No (superseded / historical / library / local) |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_soundness/src/poseidon2b_cryptanalysis.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_soundness/src/poseidon2b_cryptanalysis.rs#L190-L253) — omits `GF(2^16)` `FeedForward` collision
- [`noid_soundness/src/qrom.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_soundness/src/qrom.rs#L70-L71) — assumes 256-bit collision resistance and certifies ~64.7 ideal-QROM bits vs `noid_gkr/src/zk_auth_qrom.rs:92-98` (`103`/`83`/`85`)
- [`noid_soundness/src/parameters.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_soundness/src/parameters.rs#L94) — `ProductionParameters::load` missing V2.1 `HISTORY_STEP_NATIVE_CLASS_ID = 2` (also `v2.rs:162`)

## Root Cause & Invariant Violation

`noid_soundness` still certifies only 2 legacy/V2 classes, assumes 256-bit ideal Merkle compression despite active `FeedForward`, and disagrees with `noid_gkr::zk_auth_qrom` target bit constants.

## Impact

Automated soundness assertions do not cover the active V2.1 native class or current mainnet `FeedForward` configuration.

## Offline Verification

Verified directly at `poseidon2b_cryptanalysis.rs:190-253`, `qrom.rs:70-71, 158-171`, `parameters.rs:94`, `v2.rs:162`, and `zk_auth_qrom.rs:92-98`.

## Defensive Remediation

Add V2.1 `Class::Native` to `ProductionParameters` / `v2::calculate`, unify QROM constants into a single source of truth, and gate Category 1 pass on `FixedCapacity` (or BLAKE3).
