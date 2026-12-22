# [BBH-2026-2-000078] noid_mempool / noid_chain: zero-cost mempool exhaustion and transaction censorship via unmatchable TradeOwnerIntents (fee_rate = 0) and missing fee-based eviction

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000078` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_chain/src/mempool.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/mempool.rs#L167-L196) — `MempoolEntry::from_trade` setting `spend.fee = 0`, `fee_rate = 0`
- [`noid_chain/src/mempool.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/mempool.rs#L627-L630) — `Mempool::admit_entry` returning `MempoolError::Full` with no fee-rate eviction
- [`noid_mempool/src/trade.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/trade.rs#L99-L206) — `check_context` not verifying live on-chain market existence or bounding `valid_until`

## Root Cause & Invariant Violation

`Mempool::admit_entry` rejects new entries at `entries.len() >= 1024` with no eviction of lower-fee entries, while `TradeOwnerIntent` admission neither checks that `policy.asset` corresponds to an existing on-chain market nor caps `valid_until` and stores trades at `fee_rate = 0`.

## Impact

An attacker using 1,024 minimal dust UTXOs fills the mempool with unmatchable trade policies (never executed, 0 fees spent) and censors all honest fee-paying transactions for each 144-block epoch (~72 min), repeating indefinitely.

## Offline Verification

Verified directly at `noid_chain/src/mempool.rs:167-196, 627-630` and `noid_mempool/src/trade.rs:99-206`.

## Defensive Remediation

Implement fee-rate-based eviction in `Mempool::admit_entry`, partition trade intents into a bounded sub-pool (e.g., <=25% of capacity), verify `policy.asset` exists on-chain, and bound `valid_until` in `trade.rs::check_context`.
