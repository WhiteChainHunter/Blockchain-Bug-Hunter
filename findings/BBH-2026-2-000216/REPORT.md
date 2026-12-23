# [BBH-2026-2-000216] irium-explorer: unauthenticated GET /pool/account/:address?window=20000 triggers 20,000 sequential upstream /rpc/block HTTP calls per request

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000216` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/bin/irium-explorer.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-explorer.rs#L3766-L3849) — `pool_account` clamping `window` to `20_000` and looping up to 20,000 live `GET /rpc/block?height=h` requests per caller request

## Root Cause & Invariant Violation

Public unauthenticated `GET /pool/account/:address?window=20000` (`src/bin/irium-explorer.rs:3766-3849`) permits `window` up to `20_000` (line `3776`) and issues up to 20,000 sequential upstream `GET /rpc/block?height=h` requests to `iriumd` for every single incoming HTTP request (up to 120 req/min per IP).

## Impact

One unauthenticated client can amplify requests 20,000x against `iriumd`, saturating CPU, sockets, and RPC workers.

## Offline Verification

Verified directly in `src/bin/irium-explorer.rs:3766-3849`.

## Defensive Remediation

Serve pool account statistics from a bounded background index/cache rather than live per-request block fetches, and lower the uncached window cap drastically (e.g., `<= 256`).
