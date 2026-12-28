# [BBH-2026-1-000532] `CheckBatchTransactions` Omits `Utility::as_derivative`, Enabling Permissionless O(N^2) Block-Execution DoS in `MemoryTemporaryStorage::update` and Silent Bridge Fund Stranding

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000532` (Local Audit Ref: `AVL-04`) |
| **Severity** | `S1` — **High** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**:
  - `pallets/dactr/src/extensions/check_batch_transactions.rs:77-84, 145-174` (`WrappedCall::get_batch_call`, `CheckBatchTransactions::do_validate`)
  - `base/src/mem_tmp_storage.rs:21-25, 38-46` (`MemoryTemporaryStorage::insert`, `MemoryTemporaryStorage::update`)
  - `pallets/vector/src/lib.rs:542-556, 621-640` (`Pallet::send_message`, `failed_send_message_txs`), `pallets/vector/src/weights.rs:61` (`Weight::zero()`)
  - `runtime/src/transaction_filter.rs:36-51, 138-161`
- **Root Cause**:
  `CheckBatchTransactions` checks `Utility::{batch, batch_all, force_batch}`, `Proxy`, `Multisig`, and `Scheduler`, but completely omits permissionless `Utility::as_derivative`. Wrapping `Utility::force_batch` inside `Utility::as_derivative(0, ...)` with `AppId(0)` bypasses all batch bans on `Vector::send_message` and `DataAvailability::submit_data`. On every inner failing `send_message`, `MemoryTemporaryStorage::update` copies the entire `Vec<Compact<u32>>` across host<->WASM, decodes `k-1` items, appends `tx_idx` without deduplication, re-encodes `k` items, copies to host, and copies+decodes the old `k-1` items back only to discard them (`O(N^2)` work, while `failed_send_message_txs` is charged `Weight::zero()`).
- **Attack Path & Impact**:
  1. **Quadratic Block-Execution DoS**: Nesting 7 `force_batch`es of `10,000` minimal failing `Vector::send_message` calls (`N = 70,000`) inside `Utility::as_derivative` fits inside a single Normal extrinsic (`~3.70e12 < 3.73e12` ref_time, `~2.59 MB < 4.45 MB`), triggering ~7.35 billion `Compact<u32>` SCALE codec ops and ~7.35–14.7 GB of host<->WASM copies in one non-preemptible block execution, stalling validators well past the 20s slot time.
  2. **Permanent Fund Stranding**: Valid `Utility::as_derivative(idx, Vector::send_message(FungibleToken { .. }))` locks funds in the bridge pot while `Runtime::filter` silently drops the nested call from `bridge_root`.
- **Minimal Remediation**:
  Inspect `UtilityCall::as_derivative` (and `with_weight`/`dispatch_as`) recursively in `CheckBatchTransactions`; deduplicate `tx_idx` per extrinsic and replace `MemoryTemporaryStorage::update` with `O(1)` append; meter `failed_send_message_txs` linearly by length.
