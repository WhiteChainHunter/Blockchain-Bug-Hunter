# [BBH-2026-3-000175] warthog-core: txhash omits fromAddress (cross-sender txhash collisions hiding txs in lookup_history) & non-canonical <1024 E8 CompactUInt fee malleability

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000175` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L2, L3` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/shared/src/communication/create_payment.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/shared/src/communication/create_payment.cpp#L44-L54) — `tx_hash()` excluding `fromAddress` and hashing uncompacted fee
- [`src/node/db/chain_db.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/db/chain_db.cpp#L93-L94) — `stmtHistoryLookupByHash` using `LIMIT 1`
- [`src/shared/src/general/compact_uint.hpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/shared/src/general/compact_uint.hpp#L7-L16, L62) — Non-injective `CompactUInt` encodings for `e < 10` & raw `uint16_t` ordering

## Root Cause & Invariant Violation

`txhash` excludes sender identity, so two accounts sending identical transfer fields collide on `txhash`, causing `SELECT ... WHERE hash=? LIMIT 1` to hide one tx. For `e < 10` (`< 1024 E8`), multiple `CompactUInt` values decode to identical `Funds` while comparing differently under `operator<=>`.

## Impact

API/exchange hash lookups can miss colliding transfers, and low-fee nodes allow zero-cost fee-encoding mutations.

## Offline Verification

Verified in `create_payment.cpp:44-54`, `chain_db.cpp:93-94`, and `compact_uint.hpp:7-16, 62`.

## Defensive Remediation

Return all matching rows (or index with sender) on history lookups, compare uncompacted `Funds` in mempool RBF, and enforce canonical `CompactUInt` at a scheduled upgrade.
