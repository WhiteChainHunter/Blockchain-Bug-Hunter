# [BBH-2026-3-000176] warthog-core: leader-node assert crash on fork, ChainDB::get_block reading ROWID instead of height, and TargetV2::MaxTargetHost / Worksum mismatch

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000176` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L1, L2, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/eventloop/types/chainstate.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/eventloop/types/chainstate.cpp#L33-L38) — `ConsensusSlave::apply(Fork&&)` asserting `signedSnapshot->compatible(*headerchain)` before `apply_fork`
- [`src/node/db/chain_db.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/db/chain_db.cpp#L46, L259) — `get_block(HashView)` reading column `0` (`ROWID`) instead of column `1` (`height`)
- [`src/shared/src/block/header/difficulty_declaration.hpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/shared/src/block/header/difficulty_declaration.hpp#L57) — `MaxTargetHost = 0xe00fffffu` missing MSB & `zeros10 = 896` exceeding 256-bit `Worksum` (`worksum.cpp:83-102`)

## Root Cause & Invariant Violation

`ConsensusSlave::apply(Fork&&)` checks snapshot compatibility against the pre-fork `headerchain`; `ChainDB::get_block` reads column 0 (`ROWID`) instead of column 1 (`height`); and `MaxTargetHost` violates `TargetV2::scale`'s MSB invariant and `Worksum`'s 8-fragment width.

## Impact

Crashes leader nodes on forks and returns wrong block heights from `get_block(HashView)`.

## Offline Verification

Verified in `chainstate.cpp:33-38`, `chain_db.cpp:46, 259`, and `difficulty_declaration.hpp:57`.

## Defensive Remediation

Move L33-36 after `apply_fork` at L38; change `o.get<Height>(0)` to `o.get<Height>(1)` at `chain_db.cpp:259`; fix `MaxTargetHost` and bounds-check `Worksum` fragment index.
