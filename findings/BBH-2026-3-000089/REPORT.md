# [BBH-2026-3-000089] noid_extminer / noid_miner: 30-bit subsec_nanos() nonce start, post-reorg same-height stall, 29s unpolled PoW loop, and non-ASCII RPC slice panic

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000089` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L3` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_extminer/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_extminer/src/main.rs#L293-L301) — 30-bit `subsec_nanos()` `start_nonce`
- [`noid_extminer/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_extminer/src/main.rs#L424-L428) — `last_height` skip causing post-orphan stall
- [`noid_extminer/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_extminer/src/main.rs#L470-L480) — 29s unpolled PoW search
- [`noid_extminer/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_extminer/src/main.rs#L496) — unchecked UTF-8 byte slice `&hash[..20.min(hash.len())]`
- [`noid_miner/src/pow.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_miner/src/pow.rs#L42-L50) — 30-bit `subsec_nanos()` `random_start` + unreachable `saturating_add` zero check (`L117-L121`)

## Root Cause & Invariant Violation

Both miners seed 128-bit nonces from `<30`-bit `subsec_nanos()`; `parano1d-miner` skips templates matching `last_height` even after its solved block is orphaned, runs 29 s without tip polling, and slices RPC strings by byte offset.

## Impact

Reduces effective network/pool mining yield and stalls external miners across 1-block orphan races.

## Offline Verification

Verified directly at `noid_extminer/src/main.rs:293-301, 424-428, 470-480, 496` and `noid_miner/src/pow.rs:42-50, 117-121`.

## Defensive Remediation

Seed `start_nonce` from 128-bit `getrandom`, track `last_solved_template_id` instead of `last_height`, poll tip changes during search, and use `.chars().take(20)`.
