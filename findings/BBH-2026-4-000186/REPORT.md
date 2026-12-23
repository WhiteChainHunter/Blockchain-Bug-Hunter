# [BBH-2026-4-000186] SPEC.md / src/chain.rs / src/params.rs: FSS-RBF >= vs exact-amount discrepancy and third-party VPS hostname in MAINNET_DNS_SEEDS

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000186` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L1, L5` |
| **Mainnet Reachable** | No (non-default / local / dormant) |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`SPEC.md`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/SPEC.md#L400) — FSS-RBF documenting `>=` original amount vs exact equality in `src/chain.rs:2649-2669`
- [`src/params.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/params.rs#L86-L93) — Third-party VPS hostname `vm-2294.lnvps.cloud:18333` in `MAINNET_DNS_SEEDS` (`TODO(SEC-21)`)

## Root Cause & Invariant Violation

`SPEC.md:400` specifies FSS-RBF preserves outputs at `>=` original amount while `evaluate_rbf_bump_policy` enforces exact equality; `MAINNET_DNS_SEEDS` retains a third-party VPS hostname.

## Impact

Minor spec divergence and avoidable third-party DNS dependency for mainnet bootstrap.

## Offline Verification

Verified in `SPEC.md:400`, `src/chain.rs:2649-2669`, and `src/params.rs:86-93`.

## Defensive Remediation

Align `SPEC.md:400` with `evaluate_rbf_bump_policy` and migrate `vm-2294.lnvps.cloud` to a project-owned DNS seed.
