# piplabs/story — Sealed Proof-of-Audit Index (`STR-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `piplabs/story` (`v1.8.1`, pinned commit `6629ed11b5176592a0d4df825c490ac082c3bdd6`). All **13 verified findings** (`0 S0`, `1 S1`, `2 S2`, `7 S3`, `3 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`STR-2026`** (fingerprint `SHA-256`: `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Protocol Architecture** | IP-Native EVM + CometBFT L1 PoS (Engine API CL/EL, Go & Solidity) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`STR-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **13** (`0 S0` · `1 S1` · `2 S2` · `7 S3` · `3 S4` — **all sealed**) |

## Sealed Findings Index (`STR-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000639`](../../../findings/BBH-2026-1-000639/REPORT.md) | `S1` High | `reported_private` | `e03030734f6293a8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000639/REPORT.enc.json) |
| [`BBH-2026-2-000640`](../../../findings/BBH-2026-2-000640/REPORT.md) | `S2` Medium | `reported_private` | `dd017b418731c4bd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000640/REPORT.enc.json) |
| [`BBH-2026-2-000641`](../../../findings/BBH-2026-2-000641/REPORT.md) | `S2` Medium | `reported_private` | `44c28131ddf6f615...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000641/REPORT.enc.json) |
| [`BBH-2026-3-000642`](../../../findings/BBH-2026-3-000642/REPORT.md) | `S3` Low | `reported_private` | `7925b194f66e773c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000642/REPORT.enc.json) |
| [`BBH-2026-3-000643`](../../../findings/BBH-2026-3-000643/REPORT.md) | `S3` Low | `reported_private` | `9c58ec7a015fbd84...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000643/REPORT.enc.json) |
| [`BBH-2026-3-000644`](../../../findings/BBH-2026-3-000644/REPORT.md) | `S3` Low | `reported_private` | `8511587a28ff596e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000644/REPORT.enc.json) |
| [`BBH-2026-3-000645`](../../../findings/BBH-2026-3-000645/REPORT.md) | `S3` Low | `reported_private` | `925224d4a8edec8e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000645/REPORT.enc.json) |
| [`BBH-2026-3-000646`](../../../findings/BBH-2026-3-000646/REPORT.md) | `S3` Low | `reported_private` | `44e3648a6a2e63db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000646/REPORT.enc.json) |
| [`BBH-2026-3-000647`](../../../findings/BBH-2026-3-000647/REPORT.md) | `S3` Low | `reported_private` | `d17b525050d2f20c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000647/REPORT.enc.json) |
| [`BBH-2026-3-000648`](../../../findings/BBH-2026-3-000648/REPORT.md) | `S3` Low | `reported_private` | `22b261980a2976c5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000648/REPORT.enc.json) |
| [`BBH-2026-4-000649`](../../../findings/BBH-2026-4-000649/REPORT.md) | `S4` Info | `reported_private` | `fffb63a684b4cf4c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000649/REPORT.enc.json) |
| [`BBH-2026-4-000650`](../../../findings/BBH-2026-4-000650/REPORT.md) | `S4` Info | `reported_private` | `fde254ea12b1f72b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000650/REPORT.enc.json) |
| [`BBH-2026-4-000651`](../../../findings/BBH-2026-4-000651/REPORT.md) | `S4` Info | `reported_private` | `c774431afaccd2ea...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000651/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
