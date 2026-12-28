# [BBH-2026-2-000536] Runtime STF Does Not Enforce Presence of `Vector::failed_send_message_txs` Post-Inherent

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000536` (Local Audit Ref: `AVL-08`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `pallets/vector/src/lib.rs:399-409, 621-640`, `base/src/header_extension/builder_data.rs:67-71`, `node/src/da_block_import.rs:132-145`.
- **Root Cause**: `pallet_vector::Hooks` has no `on_finalize` check asserting `failed_send_message_txs` ran, and `from_opaque_extrinsics` silently defaults missing post-inherent to `Vec::new()`. Presence is checked only in client-side `da_block_import`, which skips verification when `is_own || (unsafe_da_sync && is_sync) || block.with_state()`.
- **Impact**: A block omitting `failed_send_message_txs` passes `Core::execute_block` with unbacked bridge messages in `data_root`, affecting `--unsafe-da-sync`, `block.with_state()` imports, and standalone STF verifiers.
- **Minimal Remediation**: Assert `DidUpdateFailedTxs::<T>::take()` inside `pallet_vector::Hooks::on_finalize`.
