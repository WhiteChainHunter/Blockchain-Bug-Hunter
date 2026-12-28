# [BBH-2026-2-000539] Uncached Synchronous Kate RPC Computation on Tokio Async Workers + MultiProof Amplification & Shared Global Rayon Pool Starvation

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000539` (Local Audit Ref: `AVL-11`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `rpc/kate-rpc/src/lib.rs:205-331`, `runtime/src/kate/native.rs:27-139`.
- **Root Cause**: `kate_queryRows`, `kate_queryProof`, `kate_queryMultiProof`, and `kate_queryDataProof` execute synchronously on Tokio async worker threads with zero grid/polynomial caching, no deduplication of `rows`/`cells`, and share Rayon's global thread pool with block production/import; `kate_queryMultiProof` shares `max_cells_size` despite returning whole cell blocks.
- **Minimal Remediation**: Offload to `spawn_blocking` gated by a `Semaphore` + dedicated Rayon pool, add bounded LRU caching of finalized grids keyed by block hash, deduplicate inputs, and enforce a tighter limit on `query_multiproof`.
