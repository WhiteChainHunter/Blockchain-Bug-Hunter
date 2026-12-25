# HathorNetwork/hathor-core — Sealed Proof-of-Audit Index (`HTR-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)` @ `4c66c73c428fd30fc354223f8f2ed316d6af311e`; 8/8 offline pytest tests and Lean 4.37.1 AuxPoW theorem passed). All **8 verified findings** (`4 S0` · `2 S1` · `2 S2`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`HTR-2026`** (fingerprint `SHA-256`: `778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [HathorNetwork/hathor-core](https://github.com/HathorNetwork/hathor-core) |
| **Pinned Commit** | `4c66c73c428fd30fc354223f8f2ed316d6af311e` (`master (Nano Contracts / OCB)`) |
| **Protocol Architecture** | Block-DAG PoW + Merged-Mining L1 (SHA-256d AuxPoW / Nano Contracts / On-Chain Blueprints, Python) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`HTR-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **8** (`4 S0` · `2 S1` · `2 S2` — **all sealed**) |

## Sealed Findings Index (`HTR-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001138`](../../../findings/BBH-2026-0-001138/REPORT.md) | `S0` Critical | `reported_private` | `016e882ceda79224...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001138/REPORT.enc.json) |
| [`BBH-2026-0-001139`](../../../findings/BBH-2026-0-001139/REPORT.md) | `S0` Critical | `reported_private` | `f4b26b1d62302e5c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001139/REPORT.enc.json) |
| [`BBH-2026-0-001140`](../../../findings/BBH-2026-0-001140/REPORT.md) | `S0` Critical | `reported_private` | `eec426574175f9db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001140/REPORT.enc.json) |
| [`BBH-2026-0-001141`](../../../findings/BBH-2026-0-001141/REPORT.md) | `S0` Critical | `reported_private` | `fd5b464bd51d43a6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001141/REPORT.enc.json) |
| [`BBH-2026-1-001142`](../../../findings/BBH-2026-1-001142/REPORT.md) | `S1` High | `reported_private` | `079993154970b661...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001142/REPORT.enc.json) |
| [`BBH-2026-1-001143`](../../../findings/BBH-2026-1-001143/REPORT.md) | `S1` High | `reported_private` | `40112138c2d39e98...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001143/REPORT.enc.json) |
| [`BBH-2026-2-001144`](../../../findings/BBH-2026-2-001144/REPORT.md) | `S2` Medium | `reported_private` | `cd8288a6c4ab3e5c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001144/REPORT.enc.json) |
| [`BBH-2026-2-001145`](../../../findings/BBH-2026-2-001145/REPORT.md) | `S2` Medium | `reported_private` | `39cabd474f69da11...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001145/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
