# [BBH-2026-3-000083] noid_rpc: unbounded concurrent TCP connections on non-loopback RPC listener and missing Host header validation

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000083` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_rpc/src/server.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_rpc/src/server.rs#L3712-L3763) — manual `listener.accept()` spawning unbounded tasks without connection semaphore or header timeout
- [`noid_rpc/src/server.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_rpc/src/server.rs#L3872-L3942) — `BearerAuthService` missing `Host` header allowlist

## Root Cause & Invariant Violation

`start_rpc_server` bypasses `jsonrpsee`'s `max_connections` by spawning unbounded tasks in a manual `accept()` loop with no header timeout, and `BearerAuthService` checks `Origin` but not `Host`.

## Impact

Unauthenticated clients can exhaust FDs on non-loopback RPC listeners prior to HTTP bearer verification.

## Offline Verification

Verified directly at `noid_rpc/src/server.rs:3712-3763, 3872-3942`.

## Defensive Remediation

Enforce global and per-IP connection semaphores plus an HTTP header timeout in `start_rpc_server`, and validate `Host` on loopback requests.
