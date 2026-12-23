# [BBH-2026-4-000152] ltr-consensus / docs/SPEC.md: three minor specification vs implementation discrepancies (Params::subsidy(0), [DIFF-1] bit-width note, [POW-1] negative/zero error variant)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000152` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L1` |
| **Mainnet Reachable** | No (non-default / local / dormant) |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-consensus/src/params.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-consensus/src/params.rs#L415-L420) — `Params::subsidy(0)` returning non-zero subsidy vs `docs/SPEC.md:345-347`
- [`docs/SPEC.md`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/docs/SPEC.md#L362, L309-L310) — `[DIFF-1]` `signed 64-bit` annotation vs `i128` (`asert.rs:54`); `[POW-1]` negative vs zero classification (`pow.rs:238-255`)

## Root Cause & Invariant Violation

`Params::subsidy(0)` returns `5 * COIN` while `SPEC.md [SUBSIDY-1]` specifies `0` (genesis is handled separately in consensus); `SPEC.md:362` writes `signed 64-bit` while `asert.rs:54` uses `i128`; and `target_from_compact(0x0180_0001)` returns `CompactError::Zero` instead of `Negative` (both rejected as `BadBits`).

## Impact

No consensus or security impact; minor API/documentation hygiene.

## Offline Verification

Verified directly in `params.rs:415-420`, `asert.rs:54`, `pow.rs:238-255`, and `docs/SPEC.md`.

## Defensive Remediation

Return `Amount::ZERO` for `height == 0` in `Params::subsidy` and clarify `docs/SPEC.md` lines 310 and 362.
