# [BBH-2026-3-000149] ltr-p2p: synchronous unthrottled per-block redb reads and SHA-256d hashing in on_getcfheaders / on_getcfcheckpt (--blockfilterindex)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000149` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-p2p/src/handler/filters.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-p2p/src/handler/filters.rs#L119-L179) — `on_getcfheaders` and `on_getcfcheckpt` unthrottled per-block redb reads + SHA-256d

## Root Cause & Invariant Violation

Each block in a `GetCFHeaders` (up to 2,000) or `GetCFCheckpt` request opens a separate redb `begin_read()` transaction and recomputes `filter_hash(&f.filter)` synchronously on the P2P thread with no per-peer rate limit.

## Impact

Starves block/header relay on seed/archive nodes serving compact filters.

## Offline Verification

Verified in `crates/ltr-p2p/src/handler/filters.rs:119-179`.

## Defensive Remediation

Persist precomputed 32-byte `filter_hash` alongside filters (or batch-read in one redb transaction) and apply a per-peer token bucket.
