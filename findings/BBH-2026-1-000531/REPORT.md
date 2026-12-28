# [BBH-2026-1-000531] Process-Global `MEM_TMP_STORAGE` Static `RwLock` Enables Zero-Cost Remote `state_call` Block-Import DoS and Validator Authoring/Import Consensus Race

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000531` (Local Audit Ref: `AVL-03`) |
| **Severity** | `S1` — **High** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**:
  - `base/src/mem_tmp_storage.rs:64-128` (`native::MEM_TMP_STORAGE`, `HostedMemTmpStorage`)
  - `pallets/vector/src/lib.rs:400-408, 542-556, 626-640, 1034-1040` (`on_initialize`, `send_message`, `failed_send_message_txs`, `ProvidePostInherent::create_inherent`)
  - `client/basic-authorship/src/basic_authorship.rs:349, 419-455` (`Proposer::propose_with`, `apply_post_inherents`)
- **Root Cause**:
  `MEM_TMP_STORAGE` is a single process-wide `static RwLock<StorageMap>` not isolated per block execution, fork overlay, or `state_call` dry-run. `Vector::on_initialize` and `Proposer::propose_with` clear it globally; failing `Vector::send_message` writes to it even during read-only `state_call` RPCs; `ProvidePostInherent::create_inherent` ignores its `&StorageMap` argument and re-reads global `MEM_TMP_STORAGE`; and `failed_send_message_txs` is `DispatchClass::Mandatory` (failing with `BadMandatory` on mismatch).
- **Attack Path & Impact**:
  1. **Zero-Cost Remote RPC Sync Halt**: On any node exposing default safe RPC (`state_call`), an attacker spams `state_call("Core_initialize_block", ...)` (0 balance/sig) or `state_call("BlockBuilder_apply_extrinsic", <failing send_message>)` (0 spent AVAIL), corrupting `MEM_TMP_STORAGE` mid-import and causing the node to reject valid canonical blocks with `BadMandatory`.
  2. **Zero-RPC Validator Consensus Race**: Concurrent block authoring (`propose_with`) and sibling/fork block import share `MEM_TMP_STORAGE`, causing missed BABE slots or false rejection of valid peer blocks.
- **Minimal Remediation**:
  Delete `MEM_TMP_STORAGE` completely; store per-block transient indices inside a per-execution `sp_externalities::Extension` or normal FRAME per-block storage written in `SignedExtension::post_dispatch` / cleared in `on_initialize`/`on_finalize`.
