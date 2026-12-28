# [BBH-2026-4-000543] `ExecutionStateRoots` Is Not Namespaced by `origin_domain`

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000543` (Local Audit Ref: `AVL-15`) |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `pallets/vector/src/lib.rs:188, 200, 441-445`.
- **Root Cause**: `ExecutionStateRoots` is keyed solely by `slot: u64` instead of `(origin_domain, slot)`. Safe while only Ethereum domain `2` is whitelisted, but creates latent cross-domain root confusion if another EVM domain is ever enabled.
- **Minimal Remediation**: Migrate `ExecutionStateRoots` (and beacon headers/sync committee state) to `StorageDoubleMap` keyed by `(origin_domain, slot)` before adding any second source domain.
