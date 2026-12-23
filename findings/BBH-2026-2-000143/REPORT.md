# [BBH-2026-2-000143] ltr-mempool: non-atomic RBF replacement evicts high-fee CPFP packages before POL-7 size trimming and ignores combined package feerate

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000143` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-mempool/src/lib.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-mempool/src/lib.rs#L378-L399) — `Mempool::accept` removing `&evicted` before checking whether replacement survives `trim_to_size()`
- [`crates/ltr-mempool/src/lib.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-mempool/src/lib.rs#L498-L558) — `Mempool::check_replacement` comparing feerate only against direct conflicts, not combined `evicted_fees / evicted_vsize`

## Root Cause & Invariant Violation

`check_replacement` compares replacement feerate only against each direct conflict's standalone feerate (ignoring high-fee CPFP descendants), and `accept()` deletes `&evicted` permanently before `trim_to_size()` checks whether the replacement itself stays above the mempool floor.

## Impact

Allows zero-cost eviction of high-fee CPFP packages from full mempools and >100x mining fee-density degradation.

## Offline Verification

Verified in `crates/ltr-mempool/src/lib.rs:378-399, 498-558`.

## Defensive Remediation

Enforce `rate_gt(fee, vsize, evicted_fees, evicted_vsize)` in `check_replacement` and check mempool eviction floor eligibility before calling `remove_leaves_first(&evicted)`.
