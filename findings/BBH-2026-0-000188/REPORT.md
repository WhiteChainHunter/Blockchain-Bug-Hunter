# [BBH-2026-0-000188] irium-explorer: unauthenticated public POST /agreement/fund proxies arbitrary JSON with privileged IRIUM_RPC_TOKEN to iriumd /rpc/fundagreement, draining the node hot wallet

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000188` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L9, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/bin/irium-explorer.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-explorer.rs#L3241-L3249, L3897-L3898) — `agreement_fund` routes exposed publicly without admin authentication
- [`src/bin/irium-explorer.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-explorer.rs#L189-L209, L375-L394) — `check_rate` allowing unauthenticated callers (120 req/min) and `proxy_post_json` injecting `Authorization: Bearer <IRIUM_RPC_TOKEN>`
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L5932-L6194) — `fund_agreement` spending node hot wallet UTXOs to caller-controlled payee/hash and broadcasting

## Root Cause & Invariant Violation

`irium-explorer` is a public HTTP explorer configured with the backend node's privileged `IRIUM_RPC_TOKEN`. Its routes `POST /agreement/fund` and `POST /api/agreement/fund` (`src/bin/irium-explorer.rs:3897-3898`) invoke `agreement_fund` (`3241-3249`), which calls `check_rate` (rate-limit-only for unauthenticated callers) and proxies the caller's arbitrary JSON payload via `settlement_proxy` -> `proxy_post_json` (`375-394`) to `iriumd`'s `POST /rpc/fundagreement` while automatically attaching `Authorization: Bearer <IRIUM_RPC_TOKEN>`. In `iriumd`, `fund_agreement` (`src/bin/iriumd.rs:5932-6194`) selects UTXOs from the node's unlocked hot wallet, funds outputs to caller-supplied `payee.address` / `secret_hash`, signs, and broadcasts.

## Impact

Any unauthenticated remote caller who can reach `irium-explorer` can invoke `POST /agreement/fund` as a confused deputy to drain 100% of the connected `iriumd` hot wallet's funds to attacker-controlled addresses.

## Offline Verification

Verified directly in `src/bin/irium-explorer.rs:189-209, 375-394, 3241-3249, 3897-3898` and `src/bin/iriumd.rs:5932-6194`.

## Defensive Remediation

Remove `POST /agreement/fund` and `POST /api/agreement/fund` from `irium-explorer` (or gate them behind mandatory fail-closed admin authentication separate from rate limiting) and provision `irium-explorer` exclusively with a read-only RPC token that cannot access wallet-signing endpoints.
