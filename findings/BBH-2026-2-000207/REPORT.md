# [BBH-2026-2-000207] spv: NiPoPoW verifier omits interlink verification and difficulty bounds, allowing zero-work total proof forgery via unconstrained header.bits

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000207` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L2` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/spv.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/spv.rs#L67-L80) — `nipopow_level` / `header_level` computing arbitrarily large superblock levels from unconstrained `header.bits`
- [`src/spv.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/spv.rs#L215-L264) — `nipopow_verify` and `nipopow_compare_proofs` omitting interlink commitment checks, trusted genesis check, and target bounds
- [`src/pow.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/pow.rs#L13-L25) — `Target::to_target` allowing exponents up to `0xff`

## Root Cause & Invariant Violation

`nipopow_verify` (`src/spv.rs:215-264`) checks that each header hash meets its own self-declared `header.bits` and that `chi` links sequentially, but never verifies cryptographic interlink commitments between non-adjacent superblocks in `pi`, does not validate `pi[0]` against a trusted genesis hash in all paths, and never bounds `header.bits` against `pow_limit` or difficulty retarget rules. Because `Target::to_target` (`src/pow.rs:13-25`) has no exponent cap, setting `header.bits = 0xff7fffff` yields a superblock level `mu` up to ~`1,784` with zero work.

## Impact

An attacker with zero hashpower can fabricate a tiny `NipopowProof` that passes `nipopow_verify` and beats any honest mainnet proof in `nipopow_compare_proofs`, deceiving light clients into accepting fabricated transactions.

## Offline Verification

Verified directly in `src/spv.rs:67-80, 215-264` and `src/pow.rs:13-25`.

## Defensive Remediation

Verify `pi[0]` against the trusted genesis hash, commit and verify interlink Merkle proofs between consecutive `pi` superblocks, enforce `target <= pow_limit` and retarget bounds on every header, and reject out-of-range compact bits in `Target::to_target`.
