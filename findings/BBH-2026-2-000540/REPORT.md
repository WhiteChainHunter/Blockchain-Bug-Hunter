# [BBH-2026-2-000540] Always-Enabled `system_fetchExtrinsicsV1` Holds Global `std::sync::Mutex` Across Blocking DB I/O and ~10 MiB Hex Encoding/Clones

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000540` (Local Audit Ref: `AVL-12`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `rpc/kate-rpc/src/system.rs:52, 66, 132-236, 805-877`, `node/src/rpc.rs:251-253`.
- **Root Cause**: Unconditionally enabled on every node, `system_fetchExtrinsicsV1` holds a blocking `std::sync::Mutex` over a 5-entry cache inside an `async fn` across synchronous RocksDB reads and ~10 MiB hex encoding/cloning. Cycling across just 6 large historical blocks causes 100% cache misses and starves Tokio RPC workers.
- **Minimal Remediation**: Perform DB I/O + encoding outside the mutex in `spawn_blocking`, store `Arc<CachedBlock>`, and hold locks only for `Arc` lookups/inserts.
