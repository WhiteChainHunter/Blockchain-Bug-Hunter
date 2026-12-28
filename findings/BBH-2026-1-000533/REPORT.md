# [BBH-2026-1-000533] Missing Once-Per-Block Guard on `DispatchClass::Mandatory` Post-Inherent `failed_send_message_txs` Enables ~1.05M-Extrinsic Overweight Block DoS

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000533` (Local Audit Ref: `AVL-05`) |
| **Severity** | `S1` — **High** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**:
  - `pallets/vector/src/lib.rs:621-640` (`Pallet::failed_send_message_txs`)
  - `node/src/da_block_import.rs:54-79` (`ensure_last_extrinsic_is_failed_send_message_txs`)
  - `runtime/src/apis.rs:431-443` (`check_if_extrinsic_is_post_inherent`)
- **Root Cause**:
  `Vector::failed_send_message_txs` is `DispatchClass::Mandatory` (exempt from `BlockWeights`, capped only by the 5 MiB raw length limit), reads `MEM_TMP_STORAGE` via `get` (non-destructive), and lacks a once-per-block `DidUpdate` storage guard. `da_block_import` only checks `body.last()`.
- **Attack Path & Impact**:
  A malicious BABE author packs ~1,048,573 copies of 5-byte `Vector::failed_send_message_txs { failed_txs: [] }` into a consensus-valid 5 MiB block, forcing ~1.05M extrinsic dispatches, host calls, ~50 MB `System::Events` writes, and ~3.14M SCALE decodes on every importing node.
- **Minimal Remediation**:
  Enforce a `DidUpdate<T>` once-per-block storage flag in `pallet_vector` (cleared in `on_finalize`/`on_initialize`) and verify in `da_block_import` that no earlier extrinsic is `failed_send_message_txs`.
