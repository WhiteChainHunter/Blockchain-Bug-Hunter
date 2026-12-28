# [BBH-2026-2-000538] `Kate::ensure_block_finalized` Only Checks Block Height, Serving Proofs for Non-Canonical / Orphaned Fork Blocks

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000538` (Local Audit Ref: `AVL-10`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `rpc/kate-rpc/src/lib.rs:149-150, 168-179`.
- **Root Cause**: `ensure_block_finalized` only checks `self.client.info().finalized_number < block_number` without verifying `self.client.hash(block_number)? == Some(block_hash)`. (Also `scope(None)` defaults to `best_hash` instead of `finalized_hash`.)
- **Impact**: Querying `kate_queryDataProof`/`kate_queryProof`/`kate_queryRows`/`kate_queryMultiProof` with an orphaned fork hash at height `<= finalized_number` returns proofs as if finalized.
- **Minimal Remediation**: Require `self.client.hash(block_number)? == Some(block_hash)` in `ensure_block_finalized` and default `at: None` to `finalized_hash`.
