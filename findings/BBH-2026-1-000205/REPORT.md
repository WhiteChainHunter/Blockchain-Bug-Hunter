# [BBH-2026-1-000205] iriumd: /explorer/agreements/:hash permits path traversal file-existence/JSON oracle and all five /explorer/* endpoints silently discard check_rate errors

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000205` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L20420-L20465) — `explorer_agreement_detail` joining unvalidated `hash` into `dir.join(format!("{}.json", hash))`
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L20246-L20535) — All 5 public `/explorer/*` handlers discarding rate-limit errors via `check_rate(&state, &addr).unwrap_or(())` and using unchecked `(page - 1) * limit`

## Root Cause & Invariant Violation

(1) `explorer_agreement_detail` (`src/bin/iriumd.rs:20420-20465`) joins the URL-decoded path parameter `hash` directly into `dir.join(format!("{}.json", hash))` without enforcing 64-hex format or rejecting `/` / `..`, returning distinct status codes for missing file vs invalid UTF-8 vs invalid JSON. (2) All five `/explorer/*` endpoints call `check_rate(&state, &addr).unwrap_or(())`, silently discarding `429 TOO_MANY_REQUESTS` on handlers that perform synchronous full-directory disk scans, and compute `(page - 1) * limit` without checked arithmetic.

## Impact

Unauthenticated remote callers on `:38300` can probe arbitrary `.json` files via path traversal and flood unthrottled full-directory disk scans.

## Offline Verification

Verified directly in `src/bin/iriumd.rs:20246-20535`.

## Defensive Remediation

Require strict 64-character lowercase hex validation on `hash` before joining paths; propagate `check_rate(&state, &addr)?;` instead of `.unwrap_or(())`; cap `limit` and use saturating arithmetic for pagination.
