# [BBH-2026-0-000192] poawx_committed_admission / chain: free offline epoch seed grinding via self-contained precommit_root and FinalityProofV1 yields permanent 100% block-production monopoly

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000192` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L2, L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/poawx_committed_admission.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_committed_admission.rs#L323-L334, L381-L389) — `seed_components_from_block` & `expected_epoch_seed` hashing parent `precommit_root` and `finality_proof.digest()`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L5329-L5378) — `validate_hidden_precommit` checking `precommit_root` purely as a self-contained root of freely chosen `RoleClaim` nonces/secrets
- [`src/poawx_finality.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_finality.rs#L287-L481) — `FinalityProofV1::digest` hashing producer-malleable vote subsets and ECDSA signatures

## Root Cause & Invariant Violation

`expected_epoch_seed(H)` derives the VRF seed for height `H` by hashing grandparent hash + parent `H-1`'s `ext.finality_proof.digest()` + parent `H-1`'s `ext.precommit_root`. Yet `validate_hidden_precommit` (`src/chain.rs:5342-5375`) validates `precommit_root` solely as a self-contained Merkle root over block `H-1`'s own `compute_claim`, `verify_claim`, and `support_claim`, whose 32-byte `secret` and `nonce` fields are completely unconstrained by any prior block (and `validate_phase20_role_claims` is not even called post-`66_400`). `FinalityProofV1::digest()` is likewise malleable via chosen vote subsets and nonces.

## Impact

Any single registered proposer producing block `H-1` grinds `ext.compute_claim.nonce` offline in milliseconds (zero PoW cost) until `expected_epoch_seed(H)` gives its own key a Round-0 VRF priority near `0`, wins height `H` with the trivial 20-bit PoW floor and full 50 IRM single-payee reward, and repeats inductively inside block `H` to monopolize 100% of mainnet blocks indefinitely.

## Offline Verification

Verified directly in `src/poawx_committed_admission.rs:323-389` and `src/chain.rs:5329-5378`.

## Defensive Remediation

Remove producer-malleable fields (`precommit_root` and `finality_proof.digest()`) from `expected_epoch_seed`. Derive epoch randomness strictly from unique, ungrindable cryptographic outputs (e.g., deterministic ECVRF output chained with multi-block lookahead / epoch-boundary freeze or a unique threshold beacon).
