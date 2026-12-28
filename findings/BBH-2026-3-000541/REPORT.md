# [BBH-2026-3-000541] Broken `pallet_vector` Benchmarks Leave `send_message_arbitrary_message` and `execute_arbitrary_message` Unscaled by Payload and Merkle Proof Size

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000541` (Local Audit Ref: `AVL-13`) |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `pallets/vector/src/benchmarking.rs:41-53, 154-187`, `runtime/src/weights/pallet_vector.rs:55-63, 156-165`.
- **Root Cause**: Both benchmarks declare `l: Linear<0, BOUNDED_DATA_MAX_LENGTH>` (100 KiB) but hardcode 4-byte / 13-byte messages, and `execute` never scales weight by up to 128 KiB of `account_proof`/`storage_proof` nodes hashed/sorted in `StorageProof::into_memory_db`.
- **Minimal Remediation**: Use `vec![0u8; l as usize]` in benchmarks, parameterize `execute` by proof byte/node sizes, and regenerate weights.
