# [BBH-2026-1-000066] noid_poseidon2b: GF(2^16) invariant subfield breaks active mainnet FeedForward Merkle compression in 2^16 calls and contradicts noid_soundness

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000066` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L6, L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_poseidon2b/src/native/permutation.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_poseidon2b/src/native/permutation.rs#L185-L206) — `ROUND_CONSTANTS`, `MDS_FULL`, `MDS_PARTIAL` all within `GF(2^16)`
- [`noid_poseidon2b/src/native/compression.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_poseidon2b/src/native/compression.rs#L325-L339) — `compress_flat_feed_forward_with_tag`
- [`noid_poseidon2b/src/native/proof_node.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_poseidon2b/src/native/proof_node.rs#L15-L21) — `ProofNodeHashVersion::FeedForward` (`#[default]`)
- [`noid_poseidon2b/src/hasher_impl.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_poseidon2b/src/hasher_impl.rs#L16-L23) — `Poseidon2bSponge::hash_pair` zero-capacity compression
- [`noid_chain/src/consensus/params.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/consensus/params.rs#L25) — `MAINNET_PROOF_HASH_ACTIVATION_HEIGHT = None`
- [`noid_soundness/src/poseidon2b_cryptanalysis.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_soundness/src/poseidon2b_cryptanalysis.rs#L194-L253) — cryptanalysis omitting the `GF(2^16)` subfield break

## Root Cause & Invariant Violation

All 264 `ROUND_CONSTANTS` lie in `{0..7} subset GF(2^4)`, all `MDS_FULL` entries lie in `GF(2^4)`, and all `MDS_PARTIAL` entries lie in `{1, 0x20, 0x200, 0x800, 0x2000} subset GF(2^16)`. Hence the 66-round Poseidon2b permutation `P` strictly preserves `phi(GF(2^16))^4` (and commutes with the Frobenius automorphism `x -> x^(2^16)`). Because `MAINNET_PROOF_HASH_ACTIVATION_HEIGHT = None`, both active mainnet V4 Wallet Authorization and `HistoryStep` BaseFold PCS execute `ProofNodeHashVersion::FeedForward`, which XORs `b ^ IV` into the capacity lanes. Setting `b = IV` cancels the non-subfield capacity IV and collapses `H_tag(a, IV)` onto a closed map `phi(GF(2^16))^2 -> phi(GF(2^16))^2` of size `2^32`, yielding birthday collisions in `~2^16` evaluations and preimages in `<= 2^32`. Zero-capacity `Poseidon2bSponge::hash_pair` exhibits the identical `2^16` subfield collapse.

## Impact

Reduces active mainnet Merkle internal node compression collision resistance from 128-bit classical / 85-bit quantum down to 16 bits, invalidating the ideal-256-bit collision bound in `noid_soundness/src/qrom.rs:70-71` and contradicting `poseidon2b_cryptanalysis.rs`. (Scoping note: leaf hashes in `ZkCapsulePcs` and `BaseFold` use fixed non-subfield capacity IVs, preventing direct forgery of two distinct valid leaf subtrees below a collided internal node without landing a leaf digest in `phi(GF(2^16))^2`.)

## Offline Verification

Verified via `cargo test -p noid_poseidon2b --lib -- proof_node` (existing test `reproduced_feed_forward_collision_separates_under_fixed_capacity` passes) and direct inspection of `permutation.rs:185-206`, `params.rs:25`, and `authorization_version.rs:31-36` confirming `FeedForward` remains active on mainnet.

## Defensive Remediation

1. Schedule and activate `MAINNET_PROOF_HASH_ACTIVATION_HEIGHT` to migrate both Wallet Auth (`V5`) and `HistoryStep` BaseFold PCS to `ProofNodeHashVersion::FixedCapacity`.
2. For future hash generations, replace `ROUND_CONSTANTS` and `MDS_PARTIAL` diagonals with full-128-bit elements outside all proper subfields of `GF(2^128)` (or migrate to BLAKE3).
3. Remove zero-capacity `Poseidon2bSponge::hash_pair` and update `noid_soundness` to fail Category 1 certification while `FeedForward` is active.
