# [BBH-2026-1-000068] noid_recursive: unconstrained trade funding input ordering in sequential_trade/kernel.rs::project_funding causes IVC soundness break and consensus split

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000068` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_recursive/src/acceptance/trace/native_assets/sequential_trade/kernel.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/native_assets/sequential_trade/kernel.rs#L402-L491) — `project_funding` (discards `row[2] = action.ordinal` at L475 after `route_sorted`)
- [`noid_chain/src/block/payload/trades.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_chain/src/block/payload/trades.rs#L155-L162) — `decode_trade_batches` slicing physical `TxBody` input order
- [`noid_tx/src/native_assets/trade.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/native_assets/trade.rs#L147-L153) — `validate_funding` requiring strictly ascending `slot_index`

## Root Cause & Invariant Violation

In `project_funding` (`kernel.rs:446-490`), each funding input stores `mul(b, &live, &action.ordinal)` in `row[2]`, routes via the unconstrained Beneš permutation `route_sorted`, and immediately discards `row[2]` on line 475 without checking that `(policy_index, action.ordinal)` is monotonically sorted. Downstream `append_trade_funding` constrains only `slot` monotonicity, not physical `action.ordinal` order.

## Impact

A malicious miner can place an honest multi-input `TradeIntent`'s funding inputs in non-ascending slot order in `TxBody`, use Beneš routing to re-sort them by `(policy_index, slot)`, preserve the exact `authorization_id` and honest V4 ZK OwnerAuth proof untouched, and produce a valid recursive `HistoryStepTerminal` proof that native full nodes unconditionally reject with `BlockBodyPayloadError::Trade` / `TradeExecutionError::Inputs`.

## Offline Verification

Verified directly at `sequential_trade/kernel.rs:446-491`, `noid_chain/src/block/payload/trades.rs:155-162`, and `noid_tx/src/native_assets/trade.rs:147-153`.

## Defensive Remediation

Immediately after `route_sorted` in `project_funding` (before discarding `row[2]`), enforce a contiguous live prefix and strict ascending lexicographical order on `(policy_index, action.ordinal [11 bits])` across consecutive live rows.
