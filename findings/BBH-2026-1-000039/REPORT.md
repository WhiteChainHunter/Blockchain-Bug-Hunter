# [BBH-2026-1-000039] payment-air: GcmCtrAir missing valid gating on BYTE_BUS multiplicity allows forging ciphertext bytes 0..16 and GCM tag bytes

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000039` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`circuits/payment-air/src/aes_air.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/aes_air.rs#L241-L246) — `GcmCtrAir::eval`
- [`circuits/payment-air/src/aes_air.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/aes_air.rs#L849-L859) — `build_gcm_airs_with` preprocessed `ct_off`/`valid` layout

## Root Cause & Invariant Violation

`GcmCtrAir::eval` inserts `[p[7], p[8] + j, cb]` onto `BYTE_BUS` with witness multiplicity `m[64 + j]` without asserting `m[64 + j] * (1 - valid) == 0` (unlike `GhashAir` at line 330 and `NarrowGhashAir` at line 465). Whenever `valid == 0`, `pt` lookup and `xor_lookup(pt, ks, cb)` have multiplicity `0`, leaving `cb` unconstrained.

1. **Ciphertext bytes `0..16` (with valid GCM tag)**: For every output `s`, non-CTR rows `bi = 0` (`H`) and `bi = 1` (`J0`) have `valid = [0; 16]`, `p[7] = s.ct_obj`, and `p[8] = 16 * bi.saturating_sub(2) = 0`. A prover sets `m[64 + 0..16] = 0` on CTR block 0 (`bi = 2`) and injects arbitrary `ct_fake[0..16]` with multiplicity `2` on row `bi = 0`, satisfying both `EqAir` and `GhashAir` so the resulting forged ciphertext carries a valid AES-GCM authentication tag.
2. **GCM tag bytes**: On the final CTR row for note v3 (`pt_len = 418`, `ct_off = 416`), `valid[2..16] = 0` while `p[8] + j = 418..432` overlaps the first **14 of 16 bytes** of the GCM tag (and 6/16 bytes for note v2 `pt_len = 410`). A prover zeroes `GH_TM`/`NG_TM` for those positions and injects arbitrary tag bytes from `GcmCtrAir`.

## Impact

Breaks the verifiable recipient encryption invariant on every output of every payment shape (`pa2-d2-pqzk`, `pa2-d2n-pqzk`, `pa2-d2g-pqzk`) and every bond exit (`sa2-pqzk`). Consensus-valid transactions can commit real value while publishing corrupted/undecryptable envelopes that permanently trap recipient funds.

## Offline Verification

Verified directly at `circuits/payment-air/src/aes_air.rs:241-246, 849-859`, confirming all `BYTE_BUS` LogUp sums balance identically with arbitrary `cb` on `bi = 0, 1` and trailing `valid == 0` slots.

## Defensive Remediation

Add `builder.assert_zero(m[64 + j].clone() * (one.clone() - valid.clone()));` in `GcmCtrAir::eval`, zero `p[7]` (`ct_obj`) on non-CTR rows as defense-in-depth, and pin updated VKs.
