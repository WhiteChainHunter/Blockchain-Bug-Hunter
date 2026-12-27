# powmachina/powmachina — Sealed Proof-of-Audit Index (`POWM-2026`)

> **Time-Locked Proof-of-Audit (Extended Embargo Until `2027-02-28`)**: Purely defensive white-box security audit of `powmachina/powmachina` (`master`, pinned commit `0e37311cdd4150551aa52c894c0e45490f90a85e`). All **25 verified findings** (`2 S0`, `7 S1`, `10 S2`, `6 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`POWM-2026`** (fingerprint `SHA-256`: `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Protocol Architecture** | Dual-Lane CPU+GPU PoW L1 (RandomX v2 + MachinaHash-G DAG / Sharepool / ASERT / Finality Attestations, Go & C++/CUDA) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Embargo Window** | 67 days (extended by maintainer request for network upgrade) — Encrypted (`POWM-2026`), scheduled unlock **`2027-02-28`** |
| **Remediation Status** | **15 Fixed** (incl. 1 `S0`, 4 `S1`, 7 `S2`, 3 `S3`) and **2 Partially Mitigated** (`BBH-2026-1-000882`, `BBH-2026-2-000890`) on `2026-12-26` in [`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) ([`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)); 8 findings remain open and all 25 dossiers stay sealed until `2027-02-28` |
| **Total Verified Findings** | **25** (`2 S0` · `7 S1` · `10 S2` · `6 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`POWM-2026` · Unlockable `2027-02-28`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000877`](../../../findings/BBH-2026-0-000877/REPORT.md) | `S0` Critical | `fixed` (`8b29a060`) | `b1bde8e155cdceb6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000877/REPORT.enc.json) |
| [`BBH-2026-0-000878`](../../../findings/BBH-2026-0-000878/REPORT.md) | `S0` Critical | `pvr_submitted` | `e7b01f2046f13924...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000878/REPORT.enc.json) |
| [`BBH-2026-1-000879`](../../../findings/BBH-2026-1-000879/REPORT.md) | `S1` High | `pvr_submitted` | `ad9f2cc3a16bf032...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000879/REPORT.enc.json) |
| [`BBH-2026-1-000880`](../../../findings/BBH-2026-1-000880/REPORT.md) | `S1` High | `pvr_submitted` | `d9005a0ee3c4b091...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000880/REPORT.enc.json) |
| [`BBH-2026-1-000881`](../../../findings/BBH-2026-1-000881/REPORT.md) | `S1` High | `fixed` (`8b29a060`) | `9383816b4a82bd57...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000881/REPORT.enc.json) |
| [`BBH-2026-1-000882`](../../../findings/BBH-2026-1-000882/REPORT.md) | `S1` High | `acknowledged` (partial `8b29a060`) | `2a50849e4cc1f82a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000882/REPORT.enc.json) |
| [`BBH-2026-1-000883`](../../../findings/BBH-2026-1-000883/REPORT.md) | `S1` High | `fixed` (`8b29a060`) | `410e2b75014f99a0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000883/REPORT.enc.json) |
| [`BBH-2026-1-000884`](../../../findings/BBH-2026-1-000884/REPORT.md) | `S1` High | `fixed` (`8b29a060`) | `3527c19fab14525b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000884/REPORT.enc.json) |
| [`BBH-2026-1-000885`](../../../findings/BBH-2026-1-000885/REPORT.md) | `S1` High | `fixed` (`8b29a060`) | `0d56b1784d54da6c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000885/REPORT.enc.json) |
| [`BBH-2026-2-000886`](../../../findings/BBH-2026-2-000886/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `7fa448481b03b6a5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000886/REPORT.enc.json) |
| [`BBH-2026-2-000887`](../../../findings/BBH-2026-2-000887/REPORT.md) | `S2` Medium | `pvr_submitted` | `8401529d044ab31b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000887/REPORT.enc.json) |
| [`BBH-2026-2-000888`](../../../findings/BBH-2026-2-000888/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `902dfaf4c130883a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000888/REPORT.enc.json) |
| [`BBH-2026-2-000889`](../../../findings/BBH-2026-2-000889/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `c357a51cf932392a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000889/REPORT.enc.json) |
| [`BBH-2026-2-000890`](../../../findings/BBH-2026-2-000890/REPORT.md) | `S2` Medium | `acknowledged` (partial `8b29a060`) | `aabe48071aacbc81...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000890/REPORT.enc.json) |
| [`BBH-2026-2-000891`](../../../findings/BBH-2026-2-000891/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `75dce0d212ca783d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000891/REPORT.enc.json) |
| [`BBH-2026-2-000892`](../../../findings/BBH-2026-2-000892/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `752ecc32d864165b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000892/REPORT.enc.json) |
| [`BBH-2026-2-000893`](../../../findings/BBH-2026-2-000893/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `2416d04a3f03b9f5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000893/REPORT.enc.json) |
| [`BBH-2026-2-000894`](../../../findings/BBH-2026-2-000894/REPORT.md) | `S2` Medium | `pvr_submitted` | `24f10e0ec0bdc32e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000894/REPORT.enc.json) |
| [`BBH-2026-2-000895`](../../../findings/BBH-2026-2-000895/REPORT.md) | `S2` Medium | `fixed` (`8b29a060`) | `c298c55897657f37...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000895/REPORT.enc.json) |
| [`BBH-2026-3-000896`](../../../findings/BBH-2026-3-000896/REPORT.md) | `S3` Low | `pvr_submitted` | `28c85a3692a18358...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000896/REPORT.enc.json) |
| [`BBH-2026-3-000897`](../../../findings/BBH-2026-3-000897/REPORT.md) | `S3` Low | `fixed` (`8b29a060`) | `9b840401605bd493...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000897/REPORT.enc.json) |
| [`BBH-2026-3-000898`](../../../findings/BBH-2026-3-000898/REPORT.md) | `S3` Low | `fixed` (`8b29a060`) | `36d3292b82daed0c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000898/REPORT.enc.json) |
| [`BBH-2026-3-000899`](../../../findings/BBH-2026-3-000899/REPORT.md) | `S3` Low | `pvr_submitted` | `3cf9311635d36efe...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000899/REPORT.enc.json) |
| [`BBH-2026-3-000900`](../../../findings/BBH-2026-3-000900/REPORT.md) | `S3` Low | `fixed` (`8b29a060`) | `2300205523c2c9e9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000900/REPORT.enc.json) |
| [`BBH-2026-3-000901`](../../../findings/BBH-2026-3-000901/REPORT.md) | `S3` Low | `pvr_submitted` | `b15eac6e9261f438...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000901/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
