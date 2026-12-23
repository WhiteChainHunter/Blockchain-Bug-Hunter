# [BBH-2026-2-000171] warthog-core: wallet plaintext 0644 private key storage, no zeroization, URL-path privkey endpoint, and unchecked optional dereference in api_call.cpp

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000171` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/wallet/main.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/wallet/main.cpp#L21-L44, L154-L168) — Plaintext JSON `Wallet::save()` with default umask & CLI `--restore <privkey>`
- [`src/wallet/api_call.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/wallet/api_call.cpp#L91-L93) — Unchecked `*error` dereference when `code != 0`
- [`src/node/api/http/endpoint.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/api/http/endpoint.cpp#L180) — Public `GET /tools/wallet/from_privkey/:privkey` exposing keys in URL logs

## Root Cause & Invariant Violation

`Wallet::save()` writes raw private keys unencrypted with default permissions (`0644`); `PrivKey` never zeroizes `keydata`; `GET /tools/wallet/from_privkey/:privkey` puts raw private keys into logged URLs; and `Endpoint::send_transaction` dereferences `*error` without checking `has_value()`.

## Impact

Exposes user private keys to local users, shell history, and HTTP access logs; crashes wallet on malformed node errors.

## Offline Verification

Verified in `wallet/main.cpp:21-44`, `api_call.cpp:91-93`, and `endpoint.cpp:180`.

## Defensive Remediation

Encrypt wallet files with Argon2id+AEAD under `0600` permissions, zeroize `PrivKey`, read restored keys via stdin, replace `*error` with `error.value_or(...)`, and remove URL-path privkey endpoints.
