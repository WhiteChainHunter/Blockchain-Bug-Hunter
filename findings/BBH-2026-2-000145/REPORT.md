# [BBH-2026-2-000145] ltr-miner: pool miner stops submitting shares due to missing TCP keepalive/read watchdog, unconditional job.stale lockout on rejected block hits, and unflushed share queue (Open Issue #14)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000145` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`bins/ltr-miner/src/pool.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/bins/ltr-miner/src/pool.rs#L348-L363) — `worker` unconditionally setting `job.stale = true` on block-target hit even if pool rejects share
- [`bins/ltr-miner/src/pool.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/bins/ltr-miner/src/pool.rs#L555-L565, L631-L701) — `handshake`/`connection` missing TCP keepalive and idle/response watchdog
- [`bins/ltr-miner/src/pool.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/bins/ltr-miner/src/pool.rs#L714-L752) — Unflushed stale `rx` share queue across reconnects & non-resetting backoff

## Root Cause & Invariant Violation

Three compounding bugs directly explain Open Issue #14: (1) `connection()` treats every 200 ms `read_timeout` as a no-op with no TCP keepalive or idle/submit deadline; (2) `worker()` unconditionally sets `job.stale = true` upon finding a block-target hit, freezing all workers until a `notify` arrives (which `ltr-pool` omits if the submit is rejected e.g. `TooFast`); (3) stale shares remain in `rx` across reconnects and `backoff` never resets to 1s after healthy sessions.

## Impact

Pool miners silently halt share submission indefinitely or for the pool's 600s idle timeout.

## Offline Verification

Verified in `bins/ltr-miner/src/pool.rs:348-363, 555-565, 631-752` and `bins/ltr-pool/src/server.rs:127-141, 803-839`.

## Defensive Remediation

Add TCP keepalive + idle/pending-submit reconnect watchdogs, remove `job.stale.store(true)` from `worker()` (rely on pool `clean: true` `notify`), drain stale `shares` on disconnect, and reset `backoff = 1` on healthy sessions.
