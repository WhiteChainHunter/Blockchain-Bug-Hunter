# [BBH-2026-0-000035] stark-backend: insufficient reserve_rows (+2 instead of +D_EF) permanently breaks zero-knowledge on mainnet proofs

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000035` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`stark-backend/crates/stark-backend/src/zk/protocol.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/zk/protocol.rs#L208-L215) — `ZkLayout::new` (`reserve_rows` calculation)
- [`stark-backend/crates/stark-backend/src/zk/protocol.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/zk/protocol.rs#L236-L240) — `ZkLayout::openings_fully_hidden`
- [`stark-backend/crates/stark-backend/src/zk/protocol.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/zk/protocol.rs#L1194-L1211) — Keccak bit column blinding
- [`stark-backend/crates/stark-backend/src/prover/stacked_pcs.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/prover/stacked_pcs.rs#L464-L486) — `stacked_matrix_zk`
- [`stark-backend/crates/stark-backend/tests/zk_full.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/tests/zk_full.rs#L372-L446) — `affine_coords` / `zk_full_proof_masked_messages_have_full_rank`

## Root Cause & Invariant Violation

Each stacked trace column and each Keccak bit column `Q_c = (w_c, r_c)` lies in the base field `F_p^H` (`BabyBear`, `p = 0x78000001`), where the final `R = reserve_rows` entries `r_c` are uniform random base-field blinding cells.

A published proof reveals two sets of public `F_p`-linear equations on each column `Q_c`:
1. **WHIR round-0 codeword openings**: `q_0 * 2^k` base-field Reed-Solomon symbols.
2. **Stacking opening `Q_c(u)`**: a single evaluation in the degree-10 extension field `EF = BabyBear^10` (`D_EF = 10`). Because `Q_c` is base-field while `eq_prism(., u)` is in `EF^H`, decomposing `Q_c(u)` in the `F_p`-basis of `BabyBear^10` yields **10 linearly independent `F_p`-linear equations** on `Q_c`.

At `zk/protocol.rs:212`, `ZkLayout::new` receives `d_ef` as a parameter yet hardcodes `+ 2` instead of `+ d_ef`:
`let full = ((q0 << params.whir.k) + 2).div_ceil(1 << l_skip) << l_skip;`

Under mainnet parameters (`l_skip = 4`, `k = 2`, `D_EF = 10`):
- **Launch suites (`pa2-d2-pqzk`, `sa2-pqzk`, `q0 = 315`)**: `q0 * 2^k = 1260`, `reserve_rows = 1264` (+4 spare), total revealed `F_p`-equations = `1260 + 10 = 1270` -> **6 exact `BabyBear` equations (~185.4 bits) leaked per stacked column** whenever all `q0` queries are distinct (`P = 95.39%`), and `>= 2` equations when `<= 1` query collides (`P = 99.89%`).
- **Active fork suite 3 (`pa2-d2g-pqzk`) & `pa2-d2n-pqzk` (`q0 = 303`)**: `q0 * 2^k = 1212`, `reserve_rows = 1216` (+4 spare), total revealed = `1222` -> **6 exact equations leaked per stacked trace column AND per Keccak bit column** (`P = 95.73%`; `>= 2` equations `P = 99.91%`).

The regression test `tests/zk_full.rs` missed this defect for two compounding reasons: line 372 slices only `.take(2)` initial-round queries, and line 440 computes `nullspace` over `EFI` (`BabyBear^10`) rather than over the base field `F` (`BabyBear`).

## Impact

Permanently and retroactively violates the zero-knowledge guarantee of all historical and live mainnet payment and stake proofs (`docs/threat-model.md:39, 43`). Any passive observer can compute `ker(B^T)` over `BabyBear` for the public observation matrix `M = [A | B]` to eliminate all blinding randomness `r_c` identically and extract hundreds to >1,000 exact noiseless linear equations over private witness columns per proof.

## Offline Verification

Verified offline via isolated Rust unit test (`cargo test -p openvm-stark-sdk --features zk`) directly calling `pq_app_params_fold2_list(20, PQ_LIST_M)`, `pq_app_params_tuned(d2n_tuning)`, and `ZkLayout::new(..., 3, 10, ...)`: both presets report `openings_fully_hidden() == true` while leaking a 6-equation deficit (`LAUNCH`: `315*4 + 10 = 1270 > 1264`; `D2G/D2N`: `303*4 + 10 = 1222 > 1216`). Also confirmed via exact `BabyBear` (`p = 0x78000001`) Gaussian elimination that `rank(B) = reserve_rows` and `dim(ker(B^T)) = 6`, yielding 6 exact witness-only `F_p` linear equations invariant to independent blinding vectors `r1, r2`.

## Defensive Remediation

1. In `stark-backend/crates/stark-backend/src/zk/protocol.rs:212`, reserve at least `(q0 << params.whir.k) + d_ef` (or `+ d_ef + 1`) base-field cells rounded up to `1 << l_skip`:
   `let full = ((q0 << params.whir.k) + d_ef).div_ceil(1 << l_skip) << l_skip;`
2. Coordinate a new proof-suite / VK activation because `reserve_rows` affects `StackedLayout::new_zk`.
3. Update `tests/zk_full.rs` to include **all** `q0` initial-round queries and compute `nullspace` over the base field `F` (`BabyBear`) with every `EF` message decomposed into its `D_EF` base coordinates.
