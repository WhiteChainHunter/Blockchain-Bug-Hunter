# [BBH-2026-2-000142] ltr-maker / ltr-swap: missing IPv6 /48 accounting, non-evicting O(N^2) RateLimiter, lock-held RPCs, premature index fsync, and unbounded axum::serve allow swap-book lockout

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000142` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`bins/ltr-maker/src/risk.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/bins/ltr-maker/src/risk.rs#L37-L70, L262-L288) — `client_key` lacking `/48` cap & `RateLimiter` retaining all current-minute keys with `O(N)` `retain`
- [`bins/ltr-maker/src/server.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/bins/ltr-maker/src/server.rs#L97-L103, L260-L308, L420-L444, L527-L579) — Unbounded `axum::serve`, lock-held RPCs in `accept`, and `evm_accept` calling `maker_prepare` before `check_client`
- [`crates/ltr-swap/src/eth/engine/maker.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-swap/src/eth/engine/maker.rs#L128-L227) — `EvmEngine::maker_prepare` incrementing & fsyncing `counter.next_index()` prior to risk checks

## Root Cause & Invariant Violation

`ltr-maker` keys limits strictly by IPv6 `/64` (unlike `ltr-explorer`/`ltr-faucet`), retains all same-minute keys in `RateLimiter::windows` with an `O(N)` mutex scan once `> 10,000`, holds global `ACCEPTS` across blocking RPCs, increments & fsyncs `counter.next_index()` before risk checks in `evm_accept`, and serves raw `axum::serve` with no connection/timeout bounds.

## Impact

One IPv6 `/48` locks out all swap reservations (`max_reserved = 5`), exhausts global EVM quotes, and induces `O(N^2)` stalls.

## Offline Verification

Verified in `bins/ltr-maker/src/{risk,server}.rs` and `crates/ltr-swap/src/eth/engine/maker.rs:163`.

## Defensive Remediation

Add IPv6 `/48` limits and a bounded LRU `RateLimiter`; perform quote/risk checks outside `ACCEPTS` and before `counter.next_index()`; enforce connection caps, deadlines, and tight `DefaultBodyLimit`.
