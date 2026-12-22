# [BBH-2026-0-000036] stark-backend / payment-air: unbounded Proof::decode_with_links ignores VK ProofLimits, enabling pre-verification OOM abort

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000036` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L5, L7` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`circuits/payment-air/src/wire.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/wire.rs#L119-L120) — `wire::decode` calling `pruned_paths::decode_with_links`
- [`circuits/payment-air/src/wire.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/wire.rs#L194) — non-pqzk `Proof::decode_from_bytes`
- [`stark-backend/crates/stark-backend/src/pruned_paths.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/pruned_paths.rs#L830-L888) — `decode_with_links`, `PREP_COMMIT` expansion, placeholder path allocation
- [`stark-backend/crates/stark-backend/src/proof.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/proof.rs#L588-L615) — `Proof::decode_with_links` passing `None` limits
- [`stark-backend/crates/stark-backend/src/decode.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/decode.rs#L239-L254) — `decode_batch_constraint_proof` zero-byte loop
- [`stark-backend/crates/stark-backend/src/decode.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/stark-backend/crates/stark-backend/src/decode.rs#L352-L415) — `decode_whir_proof` zero-byte loops

## Root Cause & Invariant Violation

Although `stark-backend` implements VK-bounded decoding (`Proof::decode_using_vk` with `ProofLimits::from_vk(mvk)`), mainnet wire verification (`wire.rs:119` -> `pruned_paths::decode_with_links` -> `Proof::decode_with_links`) passes `None` for all section decode limits (`decode_preamble`, `GkrProof::decode`, `BatchConstraintProof::decode`, `StackingProof::decode`, `WhirProof::decode`, `decode_zk_section`).

Although `vec_with_capped_capacity` caps initial allocation to 65,536 elements, multiple loops read **zero bytes from `reader`** per iteration when an inner dimension is `0`:
1. `decode.rs:239-254`: `n_max = u32::MAX` with `max_degree_plus_one = 0` pushes `2^32 - 1` empty `Vec`s (~103 GiB) while reading 0 bytes.
2. `decode.rs:352-415`: `num_commits = u32::MAX` with `initial_queries = 0` (or `initial_queries = u32::MAX` with `width = 0`, or `k_whir = 63` -> `k_exp = 2^63`) allocates >100 GiB while reading 0 bytes.
3. `pruned_paths.rs:868-888`: `PREP_COMMIT` row expansion and placeholder Merkle path allocations (`vec![vec![filler; depth]; queries]`) multiply unchecked `queries * k_exp * prep.width` or `queries * depth` into multi-GiB allocations before `verify_proof_shape` runs.

## Impact

Any unauthenticated P2P peer sending `Msg::NewPayment`/`NewStemPayment`/`NewStake`/`NewStemStake` (with a syntactically valid header/statement using public tip state, requiring zero coins or keys) or an unauthenticated `--public-rpc` `submitpayment` caller can trigger an immediate, uncatchable Rust OOM process abort on any mainnet `z0d` node.

## Offline Verification

Verified by exact code inspection of `wire.rs:119`, `pruned_paths.rs:830-888`, `proof.rs:588-615`, `decode.rs:239-254, 352-415`, and `p2p.rs:3610-3711`, confirming `may_verify(&proof)` only charges `proof.len()` (~100 bytes) before handing the buffer to `Proof::decode_with_links(..., mvk)` with `limit = None`.

## Defensive Remediation

1. Refactor `Proof::decode_with_links` to construct and enforce `ProofLimits::from_vk(mvk)` across every proof section (supporting pruned/empty public values and zero-depth Merkle paths as an explicit mode of `decode_using_vk`, **after** validating `log_height` per `BBH-2026-1-000045`).
2. Reject `mvk = None` on untrusted wire paths and update upstream `wire.rs:194` to use `Proof::decode_from_bytes_using_vk`.
3. In `decode.rs`, forbid zero-byte amplification loops (`max_degree_plus_one == 0` when `n_max > 0`, unbounded `num_commits`/`initial_queries`/`k_whir`), and validate `queries`, `k_exp`, and `depth` against VK limits prior to `pruned_paths.rs:868-888`.
