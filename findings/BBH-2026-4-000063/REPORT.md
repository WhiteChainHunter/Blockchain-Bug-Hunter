# [BBH-2026-4-000063] payment-air: ungated padding-row bus writes in RejNttDsaAir, SampleNttAir, and PublicBytesAir targeting reserved id 0

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000063` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | No (feature-gated / defense-in-depth) |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`circuits/payment-air/src/mldsa_v1key.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/mldsa_v1key.rs#L108) — `RejNttDsaAir` `POLY_BUS` send not gated by `real`
- [`circuits/payment-air/src/kem_air.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/kem_air.rs#L187-L188) — `SampleNttAir` `POLY_BUS` sends not gated by `real`
- [`circuits/payment-air/src/bytes.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/bytes.rs#L166) — `PublicBytesAir` `BYTE_BUS` multiplicity ungated on unused tail/padding

## Root Cause & Invariant Violation

On padding rows (`real = 0`), `RejNttDsaAir` (`take`) and `SampleNttAir` (`take1`, `take2`) send tuples with `poly = 0` onto `POLY_BUS` without multiplying by `real`, and `PublicBytesAir` emits `[0, 0, 0]` onto `BYTE_BUS` with unconstrained witness multiplicity on unused tail/padding cells.

## Impact

Not currently exploitable because `poly = 0` is never received on `POLY_BUS` and `ObjId = 0` is reserved on `BYTE_BUS`, but represents latent circuit fragility if id `0` is ever consumed.

## Offline Verification

Verified directly at `mldsa_v1key.rs:108`, `kem_air.rs:187-188`, and `bytes.rs:166`.

## Defensive Remediation

Multiply `take`/`take1`/`take2` by `real` in `RejNttDsaAir` and `SampleNttAir`, and gate `PublicBytesAir` multiplicities by an active-cell preprocessed flag (matching `NarrowPublicBytesAir`).
