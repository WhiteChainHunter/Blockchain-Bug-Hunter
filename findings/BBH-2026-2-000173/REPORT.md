# [BBH-2026-2-000173] warthog-core: outbound peer ban DB bypass, unbounded peers.db log growth, and BlockCache GC early-return leak / same-tick assert

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000173` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L5, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/peerserver/peerserver.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/peerserver/peerserver.cpp#L25-L34, L83-L111) — `PeerDB::set_ban` using `UPDATE` on non-inserted outbound IPs & unbounded `connection_log`/`refuse_log`
- [`src/node/asyncio/conman.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/asyncio/conman.cpp#L274-L285) — `Conman::connect` never checking ban list
- [`src/node/chainserver/state/helpers/past_chains.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/chainserver/state/helpers/past_chains.cpp#L7-L14, L56-L74) — `BlockCache::schedule` unique-key assert & `garbage_collect` returning early on `chains.size() == 0`

## Root Cause & Invariant Violation

`PeerDB::set_ban` runs `UPDATE bans` on rows that only exist for inbound peers, `Conman::connect` skips ban checks, inbound logs have no retention bound, and `BlockCache::garbage_collect` returns early when `chains.size() == 0` while `schedule` asserts unique timestamps.

## Impact

Banned outbound peers reconnect freely, `peers.db` grows indefinitely on disk, and orphaned staged blocks leak in SQLite.

## Offline Verification

Verified in `peerserver.cpp`, `conman.cpp:274-285`, and `past_chains.cpp:7-74`.

## Defensive Remediation

Use `INSERT OR REPLACE INTO bans`, check bans before outbound dial, rotate/bound connection logs, use `std::multimap` for `gcSchedule`, and remove `if (chains.size() == 0) return;`.
