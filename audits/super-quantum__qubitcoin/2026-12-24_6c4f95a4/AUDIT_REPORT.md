# super-quantum/qubitcoin — Sealed Proof-of-Audit Index (`QBIT-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-24`)**: Purely defensive 8-layer (`L1`–`L8`, `L1`–`L6` active; `L7`/`L8` N/A) white-box security & Lean 4.37.1 PoW soundness audit of `super-quantum/qubitcoin` (`main`, pinned commit `6c4f95a4c9b8975526fc7cb2eb32c721ab178cde`; offline C++/Python unit-test suites and 8 Lean 4.37.1 theorems passed). All **10 verified findings** (`2 S0` · `5 S1` · `3 S2` · `0 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`QBIT-2026`** (fingerprint `SHA-256`: `3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [super-quantum/qubitcoin](https://github.com/super-quantum/qubitcoin) |
| **Pinned Commit** | `6c4f95a4c9b8975526fc7cb2eb32c721ab178cde` (`main`) |
| **Protocol Architecture** | Quantum-Simulated PoW Bitcoin-Fork L1 (QHash 16-Qubit CUDA + deqode Stabilizer Decoding / Multi-Task ASERT, C++20) |
| **Audit Date** | `2026-12-24` |
| **Disclosure Channel** | Coordinated private disclosure via official security email (redacted during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`QBIT-2026`), scheduled unlock **`2027-01-24`** |
| **Total Verified Findings** | **10** (`2 S0` · `5 S1` · `3 S2` · `0 S3` — **all sealed**) |

## Sealed Findings Index (`QBIT-2026` · Unlockable `2027-01-24`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000966`](../../../findings/BBH-2026-0-000966/REPORT.md) | `S0` Critical | `reported_private` | `9d03a88e5b662d68...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000966/REPORT.enc.json) |
| [`BBH-2026-0-000967`](../../../findings/BBH-2026-0-000967/REPORT.md) | `S0` Critical | `reported_private` | `d329dd9bc8714598...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000967/REPORT.enc.json) |
| [`BBH-2026-1-000968`](../../../findings/BBH-2026-1-000968/REPORT.md) | `S1` High | `reported_private` | `3b46329308b02237...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000968/REPORT.enc.json) |
| [`BBH-2026-1-000969`](../../../findings/BBH-2026-1-000969/REPORT.md) | `S1` High | `reported_private` | `e86dc2462a173805...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000969/REPORT.enc.json) |
| [`BBH-2026-1-000970`](../../../findings/BBH-2026-1-000970/REPORT.md) | `S1` High | `reported_private` | `751cbbf450a90a66...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000970/REPORT.enc.json) |
| [`BBH-2026-1-000971`](../../../findings/BBH-2026-1-000971/REPORT.md) | `S1` High | `reported_private` | `8836fdacca553a22...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000971/REPORT.enc.json) |
| [`BBH-2026-1-000972`](../../../findings/BBH-2026-1-000972/REPORT.md) | `S1` High | `reported_private` | `038b5555c7ed36a3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000972/REPORT.enc.json) |
| [`BBH-2026-2-000973`](../../../findings/BBH-2026-2-000973/REPORT.md) | `S2` Medium | `reported_private` | `b97a9c755ca810a3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000973/REPORT.enc.json) |
| [`BBH-2026-2-000974`](../../../findings/BBH-2026-2-000974/REPORT.md) | `S2` Medium | `reported_private` | `d8699cbbc5922e41...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000974/REPORT.enc.json) |
| [`BBH-2026-2-000975`](../../../findings/BBH-2026-2-000975/REPORT.md) | `S2` Medium | `reported_private` | `badb6ee5a8c6000a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000975/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
