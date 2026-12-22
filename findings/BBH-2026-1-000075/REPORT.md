# [BBH-2026-1-000075] noid_mempool / noid_miner / noid_chain: pending v2.1 financial NativeIntent survives fee-step decrease or domain expansion and stalls block template production

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000075` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L8, L3` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_mempool/src/pool.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/pool.rs#L839-L850) — `on_new_block` evicting only `fee < minimum`
- [`noid_mempool/src/native.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/native.rs#L155-L166) — exact equality enforced at admission (`facts.fee != minimum`) but omitted in `check_native_context` (`L210-L285`)
- [`noid_miner/src/template.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_miner/src/template.rs#L484-L506) — missing exact fee equality pre-filter
- [`noid_chain/src/consensus/template.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/consensus/template.rs#L786-L787) — `checked_candidate(...)?` aborting entire template build (also `L870` `group.apply(...)?`)
- [`noid_miner/src/miner.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_miner/src/miner.rs#L455-L465) — retrying failed template indefinitely without evicting bad tx

## Root Cause & Invariant Violation

Consensus requires financial owner ops (`48, 64, 65, 66`) to pay **exact** `required_total(active_slot_count, log_slots)`. When occupancy steps down or `log_slots` expands, a pending financial intent now has `facts.fee > minimum`. `on_new_block` (`pool.rs:839`) only evicts `fee < minimum`, and `native::eviction_required` (`check_native_context`) omits the exact-fee check. When miners build the next block, `checked_candidate(...)?` (`consensus/template.rs:787`) returns `Err(FinancialBlockError::Fee)` and aborts the **entire** block template build; `BlockMiner::run` spins retrying every 1 s without evicting the stale transaction.

## Impact

Every honest miner carrying the gossiped stale financial intent fails template construction indefinitely, stalling network block production.

## Offline Verification

Verified directly across `noid_mempool/src/{pool.rs:839-850, native.rs:155-166,210-285}`, `noid_chain/src/consensus/template.rs:786-787,870`, and `noid_miner/src/{template.rs:484-506, miner.rs:455-465}`.

## Defensive Remediation

1. Enforce `facts.fee == minimum` inside `noid_mempool/src/native.rs::check_native_context` so `on_new_block` evicts financial intents whenever the required fee changes in either direction.
2. Refactor `noid_chain/src/consensus/template.rs:770-799, 855-873` so any failing candidate (`checked_candidate` or `group.apply`) is cleanly skipped instead of aborting the whole template with `?`.
