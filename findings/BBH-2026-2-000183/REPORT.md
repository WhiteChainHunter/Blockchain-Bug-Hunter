# [BBH-2026-2-000183] src/ecash/session.rs: incomplete TOCTOU re-validation of guardian_urls and syntax-only DNS check in EcashSession::auto_join_token_gateway

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000183` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L9, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/ecash/session.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/ecash/session.rs#L290-L371, L1506-L1574, L1580-L1600) — `auto_join_token_gateway` TOCTOU rollback omitting `guardian_urls` re-validation & syntax-only `validate_untrusted_token_gateway_url`

## Root Cause & Invariant Violation

`auto_join_token_gateway` validates `probed.custody.guardians` on probe request #1 (`L1529-1535`), then performs a second HTTP call in `join_federation`, where the TOCTOU rollback guard (`L1555-1572`) checks only `federation_id` and `network` — never re-validating `joined.federation.guardian_urls`. Independently, `validate_untrusted_token_gateway_url` checks syntax only without resolving DNS against forbidden private/loopback IP ranges.

## Impact

If `compute_federation_id` does not commit to mutable guardian URLs, a malicious gateway can substitute internal/plaintext URLs on request #2; DNS records resolving to loopback/RFC1918 also bypass the syntax-only guard.

## Offline Verification

Verified in `src/ecash/session.rs:290-371, 1506-1574`.

## Defensive Remediation

Re-validate all `joined.federation.guardian_urls` inside the TOCTOU guard (rolling back on failure), resolve DNS via `ToSocketAddrs`/custom `reqwest::dns::Resolve` rejecting private/loopback/link-local IPs, and disable HTTP redirects on untrusted auto-join clients.
