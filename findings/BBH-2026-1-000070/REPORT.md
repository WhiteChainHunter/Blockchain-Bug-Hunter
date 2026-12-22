# [BBH-2026-1-000070] noid_gkr / noid_recursive: missing inter-column batching challenge in verify_multi_batch_eval enables probability-1 forgery across all 8 exported killshot verifiers

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000070` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | No (superseded / historical / library / local) |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_gkr/src/batch_eval.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/batch_eval.rs#L504-L544) — `squeeze_alphas` starting every column at `Block128::ONE`
- [`noid_gkr/src/batch_eval.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/batch_eval.rs#L642-L663) — `squeeze_alphas_by_column` & `initial_multi_claim`
- [`noid_recursive/src/acceptance/trace/batch_eval.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/batch_eval.rs#L431-L513) — `verify_multi_batch_eval_trace`
- [`noid_gkr/src/spine_killshot.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/spine_killshot.rs#L188-L263) — `verify_spine_killshot` also discarding `inputs` in release builds (`#[cfg(not(debug_assertions))] let _ = inputs`)

## Root Cause & Invariant Violation

1. `squeeze_alphas_by_column` invokes `squeeze_alphas(channel, claims.len())` independently per column, assigning weight `Block128::ONE` to the first claim of every column with **no random inter-column batching challenge `lambda^c`**. Across the 3 columns (`state`, `s_in`, `s_out`) of all 8 exported killshot verifiers, `main.state_at_r`, `shift.s_in_at_r2`, and `shift.s_out_at_r2` all carry weight `1`, letting a prover send all-zero unified sumcheck polynomials and solve a `2x2` linear system for `(X, Y)` before `a_0` is drawn so the multi-batch initial claim equals the exact honest sum with probability 1.
2. Additionally, `verify_spine_killshot` (`spine_killshot.rs:215-223`) discards `inputs` in release builds and never pins `claimed_tx_body_hash` to the committed MLE via a `LinearEvalClaim`.

## Impact

Complete soundness break (probability-1 forgery) across all 8 publicly exported `noid_gkr` killshot verifiers and 3 `noid_recursive` trace twins. (Active mainnet `HistoryStep` migrated to `region_sidecar` + `deep_chain::c1::lane_weight_table`, which was verified to apply distinct inter-group powers `alpha^1..alpha^(4G)`.)

## Offline Verification

Verified directly at `noid_gkr/src/batch_eval.rs:504-544, 642-663`, `noid_recursive/src/acceptance/trace/batch_eval.rs:431-513`, and `noid_gkr/src/spine_killshot.rs:205-255`.

## Defensive Remediation

Multiply each column `c`'s weights by `lambda^c` from a fresh Fiat-Shamir challenge `lambda` (or use a single contiguous `squeeze_alphas` ladder across all claims), pin `inputs` and `claimed_tx_body_hash` via `verify_linear_eval_prebound` in `verify_spine_killshot`, or remove/gate deprecated public killshot exports.
