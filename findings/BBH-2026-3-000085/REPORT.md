# [BBH-2026-3-000085] noid_tx / noid_recursive: zero-value ordinary and ABI 3 contract outputs permitted everywhere, contradicting contract lifecycle specification

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000085` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_tx/src/experimental_object.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/experimental_object.rs#L195-L208) — `ObjectOpening::check_call`
- [`noid_recursive/src/acceptance/block_slots.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/block_slots.rs#L1119-L1129) — `bind_v2_spending_rules`
- [`noid_tx/src/paged_spend.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/paged_spend.rs#L377-L507) — `validate_paged_spend`
- [`docs/contracts/lifecycle.md`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/docs/contracts/lifecycle.md#L69-L71) — specification requiring positive amounts for all live outputs

## Root Cause & Invariant Violation

Neither native validation nor the R1CS circuits reject `output.amount == 0` for ordinary outputs or ABI 3 contract successor/closing/payout outputs, directly contradicting `docs/contracts/lifecycle.md:69-71`.

## Impact

Creates permanently unspendable 0-uNOID state records (not corrupting `active_slot_count` since `creation_id >= 1`, but bloating state and feeding `BBH-2026-1-000069`).

## Offline Verification

Verified directly at `experimental_object.rs:195-208`, `block_slots.rs:1119-1129`, and `paged_spend.rs:377-507`.

## Defensive Remediation

Enforce `output.amount > 0` for all live ordinary and ABI 3 contract outputs in mempool immediately and across consensus/R1CS at the next scheduled upgrade.
