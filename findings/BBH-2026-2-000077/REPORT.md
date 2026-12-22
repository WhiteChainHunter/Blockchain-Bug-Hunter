# [BBH-2026-2-000077] noid_mempool: dynamic FeeFloor contradicts exact financial fee equality, locking out token launches and NFT ops (48, 64, 65, 66) under congestion

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000077` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_mempool/src/native.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/native.rs#L155-L175) — mutually contradictory `facts.fee != minimum` and `facts.fee < state.floor.current().max(minimum)`
- [`noid_mempool/src/floor.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/floor.rs#L50-L113) — 80%/50% hysteresis `FeeFloor` tracking raw total tx fees
- [`noid_mempool/src/pool.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/pool.rs#L587-L591) — `st.floor.record(fee)`

## Root Cause & Invariant Violation

Consensus enforces exact equality `facts.fee == minimum` for ops `48, 64, 65, 66`, preventing users from adding priority fees, while `noid_mempool/src/native.rs:162-175` simultaneously enforces `facts.fee >= state.floor.current()`. Whenever congestion pushes `state.floor.current() > minimum`, the two conditions are mutually unsatisfiable.

## Impact

Under congestion or deliberate high-fee spam, no user can launch tokens, list/buy NFTs, or cancel expiring NFT listings.

## Offline Verification

Verified directly at `noid_mempool/src/native.rs:155-175` and `floor.rs:50-113`.

## Defensive Remediation

Exempt fixed-fee financial owner operations (`48, 64, 65, 66`) from the dynamic `state.floor.current()` rejection in `noid_mempool/src/native.rs` (using a dedicated bounded quota under congestion), and consider allowing optional priority tips in a future fork.
