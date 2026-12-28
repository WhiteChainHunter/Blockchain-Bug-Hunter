# armaxcoincore/armax-coin — Sealed Proof-of-Audit Index (`ARMX-2026`)

> **Time-Locked Proof-of-Audit (Extended Embargo Until `2027-01-31`)**: Purely defensive white-box security audit of `armaxcoincore/armax-coin` (`main`, re-verified at pinned commit `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` on `2026-12-27`). All **13 verified findings** (`1 S0`, `3 S1`, `4 S2`, `4 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ARMX-2026`** (fingerprint `SHA-256`: `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`, re-verified `2026-12-27` after initial `v1.0.14` review on `2026-12-23`) |
| **Protocol Architecture** | Post-Quantum CPU PoW L1 (ArmaxHash v2 BLAKE2b / ASERT-AW / ML-DSA-65, Go) |
| **Audit Date** | `2026-12-23` (re-verified on official `main` `2026-12-27`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting on `armaxcoincore/armax-coin` (Advisory ID withheld during embargo) |
| **Embargo Window** | 35 days (extended by maintainer request for `v1.0.15` rollout) — Encrypted (`ARMX-2026`), scheduled unlock **`2027-01-31`** |
| **Remediation & Delivery Status** | **8 Fixed** upstream in PRs [`#87`](https://github.com/armaxcoincore/armax-coin/pull/87), [`#92`](https://github.com/armaxcoincore/armax-coin/pull/92), [`#93`](https://github.com/armaxcoincore/armax-coin/pull/93), [`#96`](https://github.com/armaxcoincore/armax-coin/pull/96), [`#99`](https://github.com/armaxcoincore/armax-coin/pull/99) (`64510e54`), and [`#100`](https://github.com/armaxcoincore/armax-coin/pull/100) (`b15dc502`); **4 Acknowledged** (remaining `v1.0.15` & pre-mainnet items); **1 Intended** (`wontfix` rolling-testnet gate); all 13 dossiers remain sealed until `2027-01-31` |
| **Total Verified Findings** | **13** (`1 S0` · `3 S1` · `4 S2` · `4 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`ARMX-2026` · Unlockable `2027-01-31`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000902`](../../../findings/BBH-2026-0-000902/REPORT.md) | `S0` Critical | `acknowledged` | `e5f68e8daa75d3ba...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000902/REPORT.enc.json) |
| [`BBH-2026-1-000903`](../../../findings/BBH-2026-1-000903/REPORT.md) | `S1` High | `fixed` (#87) | `42e91e8f71f81d84...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000903/REPORT.enc.json) |
| [`BBH-2026-1-000904`](../../../findings/BBH-2026-1-000904/REPORT.md) | `S1` High | `fixed` (#92) | `e687988db325fff2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000904/REPORT.enc.json) |
| [`BBH-2026-1-000905`](../../../findings/BBH-2026-1-000905/REPORT.md) | `S1` High | `fixed` (#99) | `915579dfe6336d47...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000905/REPORT.enc.json) |
| [`BBH-2026-2-000906`](../../../findings/BBH-2026-2-000906/REPORT.md) | `S2` Medium | `fixed` (#93) | `aaa6ca0f0af9362b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000906/REPORT.enc.json) |
| [`BBH-2026-2-000907`](../../../findings/BBH-2026-2-000907/REPORT.md) | `S2` Medium | `acknowledged` | `b2fc59a8671e8346...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000907/REPORT.enc.json) |
| [`BBH-2026-2-000908`](../../../findings/BBH-2026-2-000908/REPORT.md) | `S2` Medium | `fixed` (#96) | `b13b05144e1810b3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000908/REPORT.enc.json) |
| [`BBH-2026-2-000909`](../../../findings/BBH-2026-2-000909/REPORT.md) | `S2` Medium | `fixed` (#93) | `09352525a6b75884...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000909/REPORT.enc.json) |
| [`BBH-2026-3-000910`](../../../findings/BBH-2026-3-000910/REPORT.md) | `S3` Low | `fixed` (#99) | `c46857418be57cf1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000910/REPORT.enc.json) |
| [`BBH-2026-3-000911`](../../../findings/BBH-2026-3-000911/REPORT.md) | `S3` Low | `acknowledged` | `a23a99d0e9a1b766...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000911/REPORT.enc.json) |
| [`BBH-2026-3-000912`](../../../findings/BBH-2026-3-000912/REPORT.md) | `S3` Low | `wontfix` | `4bcec7e9f7ed7ed6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000912/REPORT.enc.json) |
| [`BBH-2026-3-000913`](../../../findings/BBH-2026-3-000913/REPORT.md) | `S3` Low | `fixed` (#100) | `0cd91c4efc460d48...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000913/REPORT.enc.json) |
| [`BBH-2026-4-000914`](../../../findings/BBH-2026-4-000914/REPORT.md) | `S4` Info | `acknowledged` | `68b75ec4d7b3d38a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000914/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
