# tidecoin/tidecoin — Sealed Proof-of-Audit Index (`TDC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L7 active (including L7 PQC Falcon-512); L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `tidecoin/tidecoin` (`main (AuxPoW/PQC)` @ `e4d42b37913c7cfc89e507130724e90dff466328`; 7/7 offline C++ tests and Lean 4.37.1 Yespower/AuxPoW theorem passed). All **7 verified findings** (`1 S0` · `1 S1` · `2 S2` · `2 S3` · `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`TDC-2026`** (fingerprint `SHA-256`: `8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [tidecoin/tidecoin](https://github.com/tidecoin/tidecoin) |
| **Pinned Commit** | `e4d42b37913c7cfc89e507130724e90dff466328` (`main (AuxPoW/PQC)`) |
| **Protocol Architecture** | Post-Quantum UTXO PoW L1 (Yespower + Scrypt AuxPoW / Falcon-512 PQC, C++) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`TDC-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **7** (`1 S0` · `1 S1` · `2 S2` · `2 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`TDC-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001125`](../../../findings/BBH-2026-0-001125/REPORT.md) | `S0` Critical | `reported_private` | `180446cae21c7e58...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001125/REPORT.enc.json) |
| [`BBH-2026-1-001126`](../../../findings/BBH-2026-1-001126/REPORT.md) | `S1` High | `reported_private` | `4f0057a8bafe81ca...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001126/REPORT.enc.json) |
| [`BBH-2026-2-001127`](../../../findings/BBH-2026-2-001127/REPORT.md) | `S2` Medium | `reported_private` | `942207bcb1da50fe...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001127/REPORT.enc.json) |
| [`BBH-2026-2-001128`](../../../findings/BBH-2026-2-001128/REPORT.md) | `S2` Medium | `reported_private` | `2a404ae779157f6a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001128/REPORT.enc.json) |
| [`BBH-2026-3-001129`](../../../findings/BBH-2026-3-001129/REPORT.md) | `S3` Low | `reported_private` | `5e150bff0de6fa8a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001129/REPORT.enc.json) |
| [`BBH-2026-3-001130`](../../../findings/BBH-2026-3-001130/REPORT.md) | `S3` Low | `reported_private` | `6c0141c7b6cffabc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001130/REPORT.enc.json) |
| [`BBH-2026-4-001131`](../../../findings/BBH-2026-4-001131/REPORT.md) | `S4` Info | `reported_private` | `f27be14459b434d3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-001131/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
