# [BBH-2026-0-000194] chain: SwapOrderV1 and LtcSwapOrderV1 covenants allow zero-signature multi-input ExpireSweep theft, zero-cost permanent FillSell freeze (timeout = u64::MAX), and 1-block FillBuy deposit theft

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000194` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L4` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L6454-L6577) — `validate_input_script` for `OutputEncumbrance::SwapOrder` (`FillSell`, `FillBuy`, `ExpireSweep`)
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L6578-L6699) — `validate_input_script` for `OutputEncumbrance::LtcSwapOrder` (identical flaws)
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L5894-L5903, L6878-L6894) — `validate_output` & `classify_tx_priority` granting `ZeroFeeAllowed` to swap order fills

## Root Cause & Invariant Violation

Three covenant bugs affect both `SwapOrderV1` and `LtcSwapOrderV1` (live on mainnet since heights `23_850` and `24_800`): (1) `ExpireSweep` (`src/chain.rs:6559-6575, 6681-6697`) requires **no signature** and checks every input against the exact same `tx.outputs[0]` (`value >= utxo.value.saturating_sub(MAX_SWEEP_FEE)`), without requiring `tx.inputs.len() == 1` or 1-to-1 output binding — allowing a single tx spending `N >= 2` expired orders from the same maker to satisfy all `N` checks with one `tx.outputs[0]` and steal `(N-1)` orders into `tx.outputs[1]`. (2) `FillSell` (`6475, 6604`) checks only `timeout_height > spend_height` with **no upper bound**, letting any unauthenticated taker (at zero fee via `ZeroFeeAllowed`) fill any Sell order with `timeout_height = u64::MAX`. (3) `FillBuy` (`6522, 6641`) checks only `irm_timeout_height > spend_height` with **no minimum window**, letting a malicious taker set `irm_timeout_height = spend_height + 1` and refund the HTLC on the very next block (including maker deposit/excess value).

## Impact

Unauthenticated attackers can steal `(N-1)` of `N` expired maker orders in one signatureless tx, permanently burn 100% of open Sell orders at zero fee (`timeout_height = u64::MAX`), and steal maker deposits/excess from open Buy orders via 1-block timeout refunds.

## Offline Verification

Verified directly in `src/chain.rs:6454-6699, 5894-5903, 6878-6894`.

## Defensive Remediation

Enforce `tx.inputs.len() == 1` (or bind input `i` strictly to `tx.outputs[i]`) for `ExpireSweep` and order fills; enforce strict protocol bounds (`spend_height + MIN_SWAP_TIMEOUT <= timeout <= spend_height + MAX_SWAP_TIMEOUT`, or maker-committed timeout delta) on `FillSell` and `FillBuy`; ensure Buy fills preserve/require full `utxo.value` protection.
