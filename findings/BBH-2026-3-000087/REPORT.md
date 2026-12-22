# [BBH-2026-3-000087] noid_poseidon2b / noid_core: unframed sponge padding ambiguity, guaranteed OOB panic in tensor_prod_eq_ind_prepend, wrong variable in fold_lowest_packed, non-x86_64/aarch64 Flat basis corruption, and missing caps.avx2 check

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000087` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L6, L7` |
| **Mainnet Reachable** | No (superseded / historical / library / local) |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_poseidon2b/src/native/compression.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_poseidon2b/src/native/compression.rs#L190-L196) — `flush_to_squeeze` skipping padding when `filled_bytes == 0`
- [`noid_poseidon2b/src/channel.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_poseidon2b/src/channel.rs#L71-L163) — `Poseidon2bWideChannel` zero-absorb / extra-squeeze equivalence
- [`noid_core/src/mle/eq.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_core/src/mle/eq.rs#L55-L67) — `tensor_prod_eq_ind_prepend` `values.reserve(len)` + `values[2 * j]` OOB panic
- [`noid_core/src/mle/fold.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_core/src/mle/fold.rs#L118-L153) — `fold_lowest_packed` folding variable 1 instead of 0
- [`noid_core/src/hardware.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_core/src/hardware.rs#L647-L656) — `Flat<Block128>` GCM `Mul` vs tower `to_flat`/`to_tower`/`invert` (`L717-L767`) on non-x86_64/aarch64
- [`noid_core/src/cpu.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_core/src/cpu.rs#L282-L299) — missing `caps.avx2` before AVX-512 dispatch
- [`noid_core/src/sumcheck/verify.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_core/src/sumcheck/verify.rs#L22-L44) — missing `max_degree` parameter in `verify_with_channel`

## Root Cause & Invariant Violation

Collection of verified library defects outside active mainnet hot paths: (1) `flush_to_squeeze` omits padding on full rate blocks (`absorb(x); squeeze()` collides with `absorb(x); absorb(PAD_16); squeeze()`) and `absorb_wide(0)` equals an extra `squeeze_wide()`; (2) `tensor_prod_eq_ind_prepend` calls `reserve` instead of `resize` and indexes `values[2 * j]` out of bounds; (3) `fold_lowest_packed` folds packed pairs (variable 1) instead of within-lane even/odd entries (variable 0); (4) `Flat<Block128>` skips basis conversion on non-x86_64/aarch64 while unconditionally running GCM `Mul`; (5) `select_backend` omits `caps.avx2` before calling `avx2,avx512f,...` intrinsics; (6) `verify_with_channel` omits `max_degree`.

## Impact

Latent soundness, portability, and panic defects for library/WASM consumers and future callers.

## Offline Verification

Verified offline via isolated Rust unit tests (`cargo test -p noid_core`): confirmed `tensor_prod_eq_ind_prepend` panics at `noid_core/src/mle/eq.rs:62:19` (`index out of bounds: the len is 2 but the index is 2`) and `fold_lowest_packed` diverges from `fold_variable_inplace(..., r, 0)`; remaining items verified directly in source.

## Defensive Remediation

Unconditionally apply absorb-to-squeeze delimiter padding; `resize(2 * len, F::ZERO)` in `tensor_prod_eq_ind_prepend`; de-interleave lanes or remove `fold_lowest_packed`; remove architecture `#[cfg]` guards in `Flat<Block128>`; add `&& caps.avx2` in `cpu.rs`; enforce `max_degree` in `verify_with_channel`.
