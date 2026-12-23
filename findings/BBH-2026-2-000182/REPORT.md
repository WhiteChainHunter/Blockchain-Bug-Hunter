# [BBH-2026-2-000182] src/p2p.rs & src/chain.rs: unsolicited fake DuplicateBlock / already_pending defeats IBD staller detection and spoofs verified_height

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000182` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/p2p.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/p2p.rs#L3311-L3316, L3408-L3430, L4979-L4993, L5027-L5045) — `DuplicateBlock` & `UnknownParent` crediting `blocks_delivered` and resetting `consecutive_inflight_timeouts = 0` unconditionally
- [`src/chain.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/chain.rs#L3480-L3485) — `add_block` returning `DuplicateBlock` before checking non-empty body or merkle root

## Root Cause & Invariant Violation

`ChainState::add_block` returns `DuplicateBlock` purely on header hash match without checking body validity. In `src/p2p.rs:4979-4993` (and `5027-5045` for `already_pending`), the handler unconditionally increments `blocks_delivered`, resets `consecutive_inflight_timeouts = 0`, and raises `verified_height` even when `was_inflight == false`.

## Impact

An uncooperative IBD peer stays connected forever with top scheduling priority by echoing one 86-byte bogus `MSG_BLOCK` every 10 seconds.

## Offline Verification

Verified directly in `src/p2p.rs:4979-4993, 5027-5045` and `src/chain.rs:3480-3485`.

## Defensive Remediation

Credit `blocks_delivered` and reset `consecutive_inflight_timeouts` only when `was_inflight == true` and body integrity matches (`DuplicateBlock`: verify non-empty txs + matching merkle root; `UnknownParent`: require `!already_pending`).
