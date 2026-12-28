# [BBH-2026-2-000537] `Vector::send_message` Signed via Non-`MultiAddress::Id` Locks Funds On-Chain While Silently Dropped From `bridge_root`

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000537` (Local Audit Ref: `AVL-09`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `runtime/src/transaction_filter.rs:34, 101-134`, `base/src/header_extension/builder_data.rs:73-77`, `runtime/src/impls.rs:841` (`type Lookup = Indices`).
- **Root Cause**: `pallet_indices` resolves `MultiAddress::Index` / `Address32` / `Raw` during dispatch so `Vector::send_message` locks AVAIL in `avl/brdg`, but `unchecked_extrinsic.caller()` returns `Option<&AccountId>` (`None` for non-`Id` variants), causing `filter_vector_call` line 126 (`*caller?.as_ref()`) to drop the message from `bridge_root`.
- **Minimal Remediation**: Resolve `MultiAddress` via `Indices::lookup` (or record resolved sender in runtime storage during `do_send_message`), or reject non-`MultiAddress::Id` signers for `Vector::send_message` in `SignedExtra`.
