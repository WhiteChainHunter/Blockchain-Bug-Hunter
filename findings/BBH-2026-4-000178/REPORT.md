# [BBH-2026-4-000178] warthog-core: unused off-by-one OOB Headerchain(const Headerchain&, Height) copy constructor

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000178` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L1, L4` |
| **Mainnet Reachable** | No (non-default / local / dormant) |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/block/chain/header_chain.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/block/chain/header_chain.cpp#L259-L272) — `I = bs.index() + 1` OOB into `from.completeBatches` & uninitialized `finalPin`

## Root Cause & Invariant Violation

Unused constructor `Headerchain(const Headerchain&, Height)` computes `I = bs.index() + 1` (off-by-one past `from.completeBatches`) and calls `initialize_worksum()` without initializing `finalPin`.

## Impact

No current impact since uncalled; latent memory-safety trap for future callers.

## Offline Verification

Verified in `src/node/block/chain/header_chain.cpp:259-272`.

## Defensive Remediation

Delete the unused constructor or fix the index bound and initialize `finalPin`.
