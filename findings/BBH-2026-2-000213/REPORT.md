# [BBH-2026-2-000213] iriumd: WebSocket and SSE endpoints fail open when IRIUM_RPC_TOKEN is unset or empty despite 0.0.0.0:38300 default bind

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000213` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L383-L440) — `ws_handler` & `sse_handler` gating auth on `token_required && !ws_public`
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L3728-L3735) — Contrast with fail-closed `rpc_auth_decision` used by HTTP RPC

## Root Cause & Invariant Violation

While HTTP RPC authentication (`rpc_auth_decision`, lines `3728-3735`) was hardened to fail closed when `IRIUM_RPC_TOKEN` is unset or empty (because `iriumd` binds `0.0.0.0:38300` and systemd units load `EnvironmentFile` with `ignore_errors=yes`), `ws_handler` and `sse_handler` (`383-440`) still gate checks on `if token_required && !ws_public`, where `token_required` evaluates to `false` when `IRIUM_RPC_TOKEN` is missing.

## Impact

A missing or empty environment file silently exposes WebSocket and SSE endpoints to all remote clients on `:38300`.

## Offline Verification

Verified directly in `src/bin/iriumd.rs:383-440, 3728-3735`.

## Defensive Remediation

Route `ws_handler` and `sse_handler` through the same fail-closed `rpc_auth_decision` logic unless `ws_public` or `IRIUM_RPC_ALLOW_NO_AUTH=1` is explicitly enabled.
