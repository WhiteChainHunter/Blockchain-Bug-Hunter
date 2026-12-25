# qubic/core — Sealed Proof-of-Audit Index (`QUBIC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `qubic/core` (`v1.318.0 (Epoch 245)` @ `9078b911e31e4d98c433a81fa54a0eb87ee13e24`; 7/7 offline real-header C++ tests (10 findings) and Lean 4.37.1 Tick-Vote theorem passed). All **10 verified findings** (`6 S0` · `4 S1`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`QUBIC-2026`** (fingerprint `SHA-256`: `41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [qubic/core](https://github.com/qubic/core) |
| **Pinned Commit** | `9078b911e31e4d98c433a81fa54a0eb87ee13e24` (`v1.318.0 (Epoch 245)`) |
| **Protocol Architecture** | 676-Computor Quorum Useful-PoW L1 (Bpp9000 / PredictionPhase / FourQ SchnorrQ / QPI / OracleEngine, Bare-Metal C++) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`QUBIC-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **10** (`6 S0` · `4 S1` — **all sealed**) |

## Sealed Findings Index (`QUBIC-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001084`](../../../findings/BBH-2026-0-001084/REPORT.md) | `S0` Critical | `reported_private` | `98f734d38e12bce6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001084/REPORT.enc.json) |
| [`BBH-2026-0-001085`](../../../findings/BBH-2026-0-001085/REPORT.md) | `S0` Critical | `reported_private` | `cd45669c765d20dd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001085/REPORT.enc.json) |
| [`BBH-2026-0-001086`](../../../findings/BBH-2026-0-001086/REPORT.md) | `S0` Critical | `reported_private` | `69bc39e4f3791ed4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001086/REPORT.enc.json) |
| [`BBH-2026-1-001087`](../../../findings/BBH-2026-1-001087/REPORT.md) | `S1` High | `reported_private` | `083b318061c19826...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001087/REPORT.enc.json) |
| [`BBH-2026-1-001088`](../../../findings/BBH-2026-1-001088/REPORT.md) | `S1` High | `reported_private` | `5d59b59e6dbc24c3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001088/REPORT.enc.json) |
| [`BBH-2026-1-001089`](../../../findings/BBH-2026-1-001089/REPORT.md) | `S1` High | `reported_private` | `42e0e639150db136...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001089/REPORT.enc.json) |
| [`BBH-2026-0-001090`](../../../findings/BBH-2026-0-001090/REPORT.md) | `S0` Critical | `reported_private` | `22aa9d69e90bd99e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001090/REPORT.enc.json) |
| [`BBH-2026-0-001091`](../../../findings/BBH-2026-0-001091/REPORT.md) | `S0` Critical | `reported_private` | `6c0de10b23090c45...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001091/REPORT.enc.json) |
| [`BBH-2026-0-001092`](../../../findings/BBH-2026-0-001092/REPORT.md) | `S0` Critical | `reported_private` | `e23bbde50845c526...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001092/REPORT.enc.json) |
| [`BBH-2026-1-001093`](../../../findings/BBH-2026-1-001093/REPORT.md) | `S1` High | `reported_private` | `aa8f6668af06a756...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001093/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
