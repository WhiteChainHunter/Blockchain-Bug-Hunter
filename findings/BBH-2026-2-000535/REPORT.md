# [BBH-2026-2-000535] `ProxyType::NonTransfer` Fails to Filter `RuntimeCall::Vector(..)`, Allowing Non-Transfer Proxies to Permanently Destroy Derivative/Committee-Account Funds

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000535` (Local Audit Ref: `AVL-07`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `runtime/src/impls.rs:711-720`, `pallets/dactr/src/extensions/check_batch_transactions.rs:225-261`.
- **Root Cause**: `ProxyType::NonTransfer` excludes only `Balances(..)` and `Indices::transfer`, omitting `RuntimeCall::Vector(..)`. Because `CheckBatchTransactions` omits `Utility::as_derivative` and `pallet_collective::Call::execute`, a `NonTransfer` delegate can invoke `Vector::send_message(FungibleToken { .. })` via `Utility::as_derivative` (draining `derivative(real, idx)`) or `TechnicalCommittee::execute` / `TreasuryCommittee::execute` (draining `real`'s main balance) into the bridge pot with no `bridged_root` entry, permanently locking/burning those funds.
- **Minimal Remediation**: Add `| RuntimeCall::Vector(..)` to the `ProxyType::NonTransfer` exclusion match arm in `runtime/src/impls.rs:715-719`.
