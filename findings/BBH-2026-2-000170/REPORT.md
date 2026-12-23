# [BBH-2026-2-000170] warthog-core: BodyView::merkle_root() called before BodyView::valid() (SIGABRT/uninitialized read) & uninitialized stack read in GET /tools/janushash_number/:headerhex

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000170` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L2, L4, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/chainserver/state/state.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/chainserver/state/state.cpp#L423-L431, L617-L624) — Calling `bv.merkle_root(b.height)` before `if (!bv.valid())`
- [`src/shared/src/block/body/view.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/shared/src/block/body/view.cpp#L11-L68, L121-L123) — `BodyView` uninitialized `nAddresses`, throwing on short body, and non-canonical 0-tx encoding
- [`src/node/api/interface.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/api/interface.cpp#L94-L109) — `get_janushash_number` missing `return;` after `if (!parse_hex(sv, h)) cb({""});`

## Root Cause & Invariant Violation

`State::add_stage` and `append_mined_block` call `bv.merkle_root()` (which executes `assert(isValid)`) before checking `bv.valid()`, and `nAddresses` is uninitialized on early return. In `interface.cpp:99`, `get_janushash_number` omits `return;` on hex parse failure, hashing 80 bytes of uninitialized stack memory `Header h` and invoking `cb` twice.

## Impact

Triggers `SIGABRT` on invalid mined bodies and leaks/hashes uninitialized stack memory with double callback on a public HTTP endpoint.

## Offline Verification

Verified in `state.cpp:423-431, 617-624`, `view.cpp:11-68`, and `interface.cpp:94-109`.

## Defensive Remediation

Check `if (!bv.valid())` before `bv.merkle_root()`, default-initialize `nAddresses = 0`, guard `rd.remaining()` in `BodyView`, and add `return;` at `interface.cpp:99`.
