# [BBH-2026-1-000067] noid_recursive: unconstrained trade payout output ordering in sequential_trade/kernel.rs::bind_payout_actions causes IVC soundness break and consensus split

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000067` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_recursive/src/acceptance/trace/native_assets/sequential_trade/kernel.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/native_assets/sequential_trade/kernel.rs#L560-L670) — `bind_payout_actions` (overwrites `row[2]` at L607 without order check)
- [`noid_recursive/src/acceptance/trace/native_assets/actions.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/native_assets/actions.rs#L217-L243) — `route_sorted` (unconstrained Beneš routing)
- [`noid_tx/src/native_assets/trade/execution.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/native_assets/trade/execution.rs#L152-L159) — native exact positional check `execution.outputs != outputs`

## Root Cause & Invariant Violation

`route_sorted` delegates to `route_permutation_prefix`, a witness-routed Beneš permutation network that constrains only multiset equality and requires callers to constrain output order (`permutation_network.rs:8-11`). In `bind_payout_actions` (`kernel.rs:595-612`), `expected` populates `row[2] = live * (3 * i + rank)`, calls `route_sorted`, emits **zero** live-prefix or `(header_page, 3*i + rank)` monotonicity constraints, and immediately overwrites `row[2]` with `pack(&ordinal)` (`0, 1, ..., K-1`).

## Impact

Without owning any trader keys, a malicious miner can permute physical payout outputs of honest `ExecuteTrades` (op 80) transactions, changing output `creation_id`s, `tx_root`, and `state_root` while producing a 100% valid recursive `HistoryStepTerminal` proof. Snapshot-syncing / recursive-proof verifiers accept the forged chain whereas full validating nodes reject it with `TradeExecutionError::Outputs` (`ConsensusError::ShapeMismatch`), causing a hard consensus split. (No value inflation occurs because the Beneš bijection preserves the payout multiset.)

## Offline Verification

Verified directly at `sequential_trade/kernel.rs:565-670`, `permutation_network.rs:6-11`, `trade/execution.rs:152-159`, and `mdbx_context.rs:1418-1430`.

## Defensive Remediation

Immediately after `route_sorted` at `sequential_trade/kernel.rs:595` (before overwriting `row[2]`), enforce both a contiguous live prefix (`mul(live, 1 + previous_live) == 0`) and strict ascending lexicographical order on `(header_page [16 bits], 3*i + rank [11 bits])` across consecutive live rows.
