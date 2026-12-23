# [BBH-2026-1-000206] irium-wallet-api: binds 0.0.0.0 by default, fails open when IRIUM_WALLET_API_TOKEN is unset, and omits api_authorized checks on 11 privileged mutating POST proxy routes

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000206` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L9, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/bin/irium-wallet-api.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-wallet-api.rs#L136-L144) — `api_authorized` returning `true` (fail-open) whenever `IRIUM_WALLET_API_TOKEN` is unset or empty
- [`src/bin/irium-wallet-api.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-wallet-api.rs#L338-L598, L651) — 11 mutating POST routes omitting `api_authorized` while attaching `state.rpc_token`, plus default bind `0.0.0.0`
- [`src/bin/irium-wallet-api.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-wallet-api.rs#L216-L248) — Raw `q.address` interpolated unencoded into upstream query strings

## Root Cause & Invariant Violation

`irium-wallet-api` binds `0.0.0.0` by default (`src/bin/irium-wallet-api.rs:651`). `api_authorized` (`136-144`) returns `true` whenever `IRIUM_WALLET_API_TOKEN` is unset or empty. Even when `IRIUM_WALLET_API_TOKEN` IS configured, only `/submit_tx` calls `api_authorized`; all 11 other mutating POST endpoints (`/policy/set`, `/proof/submit`, `/agreement/create`, `/settlement/build`, etc., lines `338-598`) omit `api_authorized` entirely and proxy directly to `iriumd` while attaching `state.rpc_token`. Additionally, read endpoints interpolate `q.address` unencoded into upstream URLs.

## Impact

Any network-reachable caller bypasses `IRIUM_WALLET_API_TOKEN` completely to execute privileged `iriumd` RPCs as a confused deputy.

## Offline Verification

Verified directly in `src/bin/irium-wallet-api.rs:136-156, 216-248, 338-598, 651`.

## Defensive Remediation

Default bind to `127.0.0.1`, fail closed in `api_authorized` when no token is configured, enforce `api_authorized` uniformly via Axum middleware across all mutating routes, and percent-encode all forwarded query parameters.
