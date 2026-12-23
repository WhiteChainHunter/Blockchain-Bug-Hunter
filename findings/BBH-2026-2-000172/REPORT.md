# [BBH-2026-2-000172] warthog-core: Mempool BalanceEntry leak, broken RBF clearSum balance check, and CompactUInt::next() overflow SIGABRT

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000172` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/mempool/mempool.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/mempool/mempool.cpp#L219-L256, L287-L295) — `balanceEntries.try_emplace` before check & RBF `clearSum` skipping `match->second.spend_assert()`
- [`src/shared/src/general/compact_uint.hpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/shared/src/general/compact_uint.hpp#L52-L58) — `CompactUInt::next()` overflowing `MAXSUPPLY` (unreachable `assert` after `return`)

## Root Cause & Invariant Violation

`insert_tx_throw` inserts into `balanceEntries` before balance checks (leaking empty entries on `EBALANCE`), omits `match`'s spend from `clearSum` during RBF, and `CompactUInt::next()` increments blindly past `MAXSUPPLY` (causing `/transaction/minfee` to abort).

## Impact

Degrades mempool memory, breaks legitimate RBF replacements, and risks `SIGABRT` on `/transaction/minfee`.

## Offline Verification

Verified in `mempool.cpp:219-295` and `compact_uint.hpp:52-58`.

## Defensive Remediation

Clean up empty `BalanceEntry` on failure, initialize `clearSum` with `match`'s spend, and clamp `CompactUInt::next()` at the maximum valid `<= MAXSUPPLY` encoding.
