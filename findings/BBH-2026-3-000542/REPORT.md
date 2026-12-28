# [BBH-2026-3-000542] `CheckBatchTransactions` Omits `DataAvailability::submit_data` Checks in `Proxy`, `Multisig`, and `Scheduler`

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000542` (Local Audit Ref: `AVL-14`) |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `pallets/dactr/src/extensions/check_batch_transactions.rs:225-379`, `pallets/dactr/src/extensions/check_app_id.rs:88-93`, `runtime/src/transaction_filter.rs:36-50`.
- **Root Cause**: `recursive_proxy_call`, `recursive_multisig_call`, and `recursive_scheduler_call` check only `is_send_message_call()` and omit `is_submit_data_call()`. Wrapped `submit_data` calls bypass `AllExtrinsicsLen`, emit `DataSubmitted`, and charge fees while being silently excluded from `submitted_root` and Kate commitments.
- **Minimal Remediation**: Add `ensure!(!call.is_submit_data_call(), InvalidTransaction::Custom(UnexpectedSubmitDataCall as u8))` to all three recursive helpers.
