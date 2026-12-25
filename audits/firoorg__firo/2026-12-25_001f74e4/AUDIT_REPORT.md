# firoorg/firo — Sealed Proof-of-Audit Index (`FIRO-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 + L8 active; L7 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `firoorg/firo` (`v0.14.15+` @ `001f74e4feb1e1f48da2975ce5b1da38a4949bc3`; 6/6 offline C++ tests and Lean 4.37.1 FiroPoW theorem passed). All **5 verified findings** (`3 S0` · `2 S1`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`FIRO-2026`** (fingerprint `SHA-256`: `ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [firoorg/firo](https://github.com/firoorg/firo) |
| **Pinned Commit** | `001f74e4feb1e1f48da2975ce5b1da38a4949bc3` (`v0.14.15+`) |
| **Protocol Architecture** | Privacy PoW + LLMQ L1 (FiroPoW / Spark ZK / Lelantus / ChainLocks, C++) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`FIRO-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **5** (`3 S0` · `2 S1` — **all sealed**) |

## Sealed Findings Index (`FIRO-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001106`](../../../findings/BBH-2026-0-001106/REPORT.md) | `S0` Critical | `reported_private` | `5c0892616cba62f5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001106/REPORT.enc.json) |
| [`BBH-2026-0-001107`](../../../findings/BBH-2026-0-001107/REPORT.md) | `S0` Critical | `reported_private` | `e5f892588613c166...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001107/REPORT.enc.json) |
| [`BBH-2026-0-001108`](../../../findings/BBH-2026-0-001108/REPORT.md) | `S0` Critical | `reported_private` | `fee5359055dfdb41...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001108/REPORT.enc.json) |
| [`BBH-2026-1-001109`](../../../findings/BBH-2026-1-001109/REPORT.md) | `S1` High | `reported_private` | `8bd01363f05a6723...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001109/REPORT.enc.json) |
| [`BBH-2026-1-001110`](../../../findings/BBH-2026-1-001110/REPORT.md) | `S1` High | `reported_private` | `957ce93be68fdf2d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001110/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id FIRO-2026 --key-hex <256-hex-char-FIRO-2026-key> --write
```
