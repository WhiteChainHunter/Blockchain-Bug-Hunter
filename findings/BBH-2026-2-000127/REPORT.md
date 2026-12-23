# [BBH-2026-2-000127] xelis_common / xelis_daemon: WebSocket X-Forwarded-For leftmost-IP limit bypass and inline notification backpressure stalling P2P and GetWork

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000127` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_common/src/rpc/server/websocket/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/rpc/server/websocket/mod.rs#L139-L144, L420-L430) — `get_client_address` trusting leftmost `X-Forwarded-For` without proxy allowlist
- [`xelis_common/src/rpc/server/websocket/handler.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/rpc/server/websocket/handler.rs#L75-L97) — `EventWebSocketHandler::notify` holding `events.read()` across `send_text().await`
- [`xelis_daemon/src/rpc/getwork/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/rpc/getwork/mod.rs#L310, L340-L369, L433-L452) — `GetWorkServer` awaiting `send_json().await` under `miners.lock()`
- [`xelis_daemon/src/p2p/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/p2p/mod.rs#L773, L1540, L2535) — Inline `rpc.notify_clients_with(...).await` on P2P tasks

## Root Cause & Invariant Violation

`get_client_address` unconditionally parses the leftmost IP in `X-Forwarded-For` without checking a trusted proxy allowlist. Furthermore, P2P handlers and `GetWorkServer` await unbounded-time WebSocket `send_text`/`send_json` calls inline (holding `miners.lock()` / `events.read()`), allowing slow readers to backpressure core networking.

## Impact

Remote clients bypass `--rpc-max-connections-per-ip` and can stall P2P peer acceptance, ping handling, and GetWork job pushes.

## Offline Verification

Verified in `websocket/mod.rs:420-430`, `handler.rs:75-97`, `getwork/mod.rs`, and `p2p/mod.rs`.

## Defensive Remediation

Trust `X-Forwarded-For` only from configured `--rpc-trusted-proxies` (parsing rightmost untrusted hop); use non-blocking `try_send` (disconnecting slow consumers) and never await client WebSocket sends inline inside P2P tasks or lock guards.
