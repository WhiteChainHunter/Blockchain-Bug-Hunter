# [BBH-2026-2-000215] iriumd: unauthenticated POST /poawx/receipt allows pending-receipt queue eviction with 4-bit PoW and unbounded persisted payload bloat

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000215` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L5, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L15762-L15895) — `poawx_post_receipt` omitting RPC auth, admitting 4-bit PoW, unvalidated `lane`, unbounded field sizes, and FIFO eviction at 255 entries

## Root Cause & Invariant Violation

`POST /poawx/receipt` (`src/bin/iriumd.rs:15762-15895`) has no authentication or loopback check, admits receipts at `POAWX_MIN_ACTIVE_DIFFICULTY_BITS = 4` (~16 hashes), does not validate `req.lane` against allowed lanes, imposes no size cap on `solution_bytes`/`delegation`/`phase20_ext`, and evicts oldest entries (`pending.drain(0..excess)`) whenever `pending.len() > 255`, persisting the queue to disk.

## Impact

Any remote unauthenticated caller on `:38300` can trivially flush honest pending PoAW-X receipts with 4-bit PoW spam and bloat persisted receipt storage.

## Offline Verification

Verified directly in `src/bin/iriumd.rs:15762-15895`.

## Defensive Remediation

Restrict `POST /poawx/receipt` to authenticated/loopback callers (or require active difficulty + per-IP/per-worker rate limits), validate `lane` against allowed constants, cap payload field sizes, and prefer higher-difficulty/unique-worker receipts over FIFO eviction.
