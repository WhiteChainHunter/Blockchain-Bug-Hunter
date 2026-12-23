# [BBH-2026-3-000184] src/pool.rs: pool miner idle-timeout reset on malformed/non-job frames, silent 0 H/s stall on nonce exhaustion, and unbounded job_tx channel

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000184` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L9, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/pool.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/pool.rs#L1885, L1931, L1975-L1987, L2098-L2100, L2340-L2368) — `last_rx` updated before JSON parse/on Ping, idle wait after nonce exhaustion, and unbounded `mpsc::channel` `job_tx`

## Root Cause & Invariant Violation

`last_rx = Instant::now()` runs before `serde_json::from_str` succeeds and on Ping/Pong/non-text frames; exhausting a nonce range prints a warning and idles at 0 H/s indefinitely while keepalives keep the socket alive; and `job_tx` is an unbounded `mpsc::channel` while the worker blocks inside `ensure_seed`.

## Impact

Traps miners in 0 H/s zombie sessions against stalled pools/proxies and allows unbounded memory queueing during dataset rebuilds (distinct from PR #53).

## Offline Verification

Verified in `src/pool.rs:1885, 1931, 1975-1987, 2098-2100, 2340-2368`.

## Defensive Remediation

Update liveness only on valid parsed `PoolServerMsg` (plus a dedicated `worker_idle_since` reconnect timer), and replace `job_tx` with a bounded/latest-job overwrite slot.
