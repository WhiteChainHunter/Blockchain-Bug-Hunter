# [BBH-2026-1-000040] payment-air: KeyExpAir missing real gating on KW_BUS multiplicity breaks AES-256 key word 0 binding for output 0 and bond exits

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000040` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`circuits/payment-air/src/aes_air.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/aes_air.rs#L120-L146) — `KeyExpAir::eval`
- [`circuits/payment-air/src/aes_air.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/aes_air.rs#L1019-L1027) — `pad(ke_prep, ...)` zero-row padding

## Root Cause & Invariant Violation

`KeyExpAir` emits 60 real rows per output (`kid in 0..n_out`, `i in 0..60`). Because `60 * n_out` is never a power of two for any supported `n_out in 1..=8`, `prep.padded()` always appends 4 to 212 all-zero padding rows (`real = 0, kid = 0, i = 0`). The `KW_BUS` key `[kid = 0, i = 0, b, val]` is the exact key address of word 0 (`key[0..4]`) of output 0's AES-256 key.

At `aes_air.rs:145`, `kw.add_key_with_lookups(builder, [kid, i, c(b), m[KE_W + b]], m[KE_MULT + b])` omits `m[KE_MULT + b] * (1 - real) == 0`. A prover can set `m[KE_MULT + 0..4] = 0` on real row 0 and emit arbitrary `fake_w0[0..4]` from a padding row, cascading through all 15 AES-256 round keys for output 0.

## Impact

Completely breaks AES-256 key binding for output 0 of every payment shape and for the output of every bond exit across all mainnet payment and stake suites, enabling consensus-valid transactions with permanently undecryptable recipient envelopes.

## Offline Verification

Verified directly at `circuits/payment-air/src/aes_air.rs:120-146, 1019-1027`, confirming `60 * n_out` is never a power of two for `1 <= n_out <= 8` and `m[KE_W + b]`/`m[KE_MULT + b]` are unconstrained on padding rows.

## Defensive Remediation

Add `builder.assert_zero(m[KE_MULT + b].clone() * (one.clone() - real.clone()));` in `KeyExpAir::eval` before `kw.add_key_with_lookups`, and pin updated VKs.
