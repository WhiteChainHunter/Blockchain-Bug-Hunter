# DigiByte-Core/digibyte — Sealed Proof-of-Audit Index (`DGB-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `DigiByte-Core/digibyte` (`v9.26.x (develop)` @ `c5449487c59e09171847255213d2d7b90122207b`; 4/4 offline real-source C++ tests and Lean 4.37.1 5-Algo PoW theorem passed). All **4 verified findings** (`1 S0` · `2 S1` · `1 S2`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`DGB-2026`** (fingerprint `SHA-256`: `07e34b9d61e46b25f809fde7a58fc33375f5641e4ea369c9c9f229b746159457`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [DigiByte-Core/digibyte](https://github.com/DigiByte-Core/digibyte) |
| **Pinned Commit** | `c5449487c59e09171847255213d2d7b90122207b` (`v9.26.x (develop)`) |
| **Protocol Architecture** | 5-Algo Multi-PoW UTXO L1 (SHA256D/Scrypt/Skein/Qubit/OdoPoW / MultiShield V4 / DigiDollar, C++) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`DGB-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **4** (`1 S0` · `2 S1` · `1 S2` — **all sealed**) |

## Sealed Findings Index (`DGB-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001080`](../../../findings/BBH-2026-0-001080/REPORT.md) | `S0` Critical | `reported_private` | `4e6439defa6b6b7c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001080/REPORT.enc.json) |
| [`BBH-2026-1-001081`](../../../findings/BBH-2026-1-001081/REPORT.md) | `S1` High | `reported_private` | `0e9d2c084595afb7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001081/REPORT.enc.json) |
| [`BBH-2026-1-001082`](../../../findings/BBH-2026-1-001082/REPORT.md) | `S1` High | `reported_private` | `530db2fc4ca617c3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001082/REPORT.enc.json) |
| [`BBH-2026-2-001083`](../../../findings/BBH-2026-2-001083/REPORT.md) | `S2` Medium | `reported_private` | `b7004995a38a08c5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001083/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id DGB-2026 --key-hex <256-hex-char-DGB-2026-key> --write
```
