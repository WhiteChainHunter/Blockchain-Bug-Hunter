# Tarcoin/tarcoin — Sealed Proof-of-Audit Index (`TAR-2026`)

> **Time-Locked Proof-of-Audit (7-Day Embargo Until `2027-01-07`)**: Purely defensive 8-layer (`L1`–`L8`: `L1`–`L7` active including L4 Lean 4 PoW soundness proof and L7 Post-Quantum ML-DSA-87 audit; `L8` N/A) white-box security audit of `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)` @ `c37f9eb31053fe260e47ca627040736b97ec17b9`; all offline C++20/Node.js/Python verification tests and Lean 4 SHA-256d PoW soundness proof passed with 0 sorry / 0 axioms). All **14 verified findings** (`6 S0` · `5 S1` · `2 S2` · `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`TAR-2026`** (fingerprint `SHA-256`: `eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [Tarcoin/tarcoin](https://github.com/Tarcoin/tarcoin) |
| **Pinned Commit** | `c37f9eb31053fe260e47ca627040736b97ec17b9` (`master (v2.0.0 TIP-0003)`) |
| **Protocol Architecture** | Post-Quantum UTXO PoW L1 (SHA-256d / DGWv3+EDA / TIP-0003 ML-DSA-87 / TNS / Polygon wTAR, C++/Node/Solidity) |
| **Audit Date** | `2026-12-31` |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is disabled on `Tarcoin/tarcoin`) |
| **Embargo Window** | 7 days — Encrypted (`TAR-2026`), scheduled unlock **`2027-01-07`** |
| **L4 Lean 4 PoW Soundness** | `Proved (Machine-Checked, exit 0, 0 sorry, 0 axioms)` |
| **Total Verified Findings** | **14** (`6 S0` · `5 S1` · `2 S2` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`TAR-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001146`](../../../findings/BBH-2026-0-001146/REPORT.md) | `S0` Critical | `verified` | `eb3fcba5beb54bdb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001146/REPORT.enc.json) |
| [`BBH-2026-0-001147`](../../../findings/BBH-2026-0-001147/REPORT.md) | `S0` Critical | `verified` | `00fa557e52a29707...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001147/REPORT.enc.json) |
| [`BBH-2026-0-001148`](../../../findings/BBH-2026-0-001148/REPORT.md) | `S0` Critical | `verified` | `ae36ff169f4aa978...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001148/REPORT.enc.json) |
| [`BBH-2026-0-001149`](../../../findings/BBH-2026-0-001149/REPORT.md) | `S0` Critical | `verified` | `7d3fea7c4f8f719b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001149/REPORT.enc.json) |
| [`BBH-2026-0-001150`](../../../findings/BBH-2026-0-001150/REPORT.md) | `S0` Critical | `verified` | `449e82d9c818aee9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001150/REPORT.enc.json) |
| [`BBH-2026-0-001151`](../../../findings/BBH-2026-0-001151/REPORT.md) | `S0` Critical | `verified` | `8019347aa2434ff2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001151/REPORT.enc.json) |
| [`BBH-2026-1-001152`](../../../findings/BBH-2026-1-001152/REPORT.md) | `S1` High | `verified` | `d92a1adf68877ef9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001152/REPORT.enc.json) |
| [`BBH-2026-1-001153`](../../../findings/BBH-2026-1-001153/REPORT.md) | `S1` High | `verified` | `5699f81589a133d3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001153/REPORT.enc.json) |
| [`BBH-2026-1-001154`](../../../findings/BBH-2026-1-001154/REPORT.md) | `S1` High | `verified` | `549df65e50ca5b5a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001154/REPORT.enc.json) |
| [`BBH-2026-1-001155`](../../../findings/BBH-2026-1-001155/REPORT.md) | `S1` High | `verified` | `472d797bed655b70...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001155/REPORT.enc.json) |
| [`BBH-2026-1-001156`](../../../findings/BBH-2026-1-001156/REPORT.md) | `S1` High | `verified` | `cf588f84ae72e338...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001156/REPORT.enc.json) |
| [`BBH-2026-2-001157`](../../../findings/BBH-2026-2-001157/REPORT.md) | `S2` Medium | `verified` | `89987b3813bf7334...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001157/REPORT.enc.json) |
| [`BBH-2026-2-001158`](../../../findings/BBH-2026-2-001158/REPORT.md) | `S2` Medium | `verified` | `5783f0a5ef3c523d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001158/REPORT.enc.json) |
| [`BBH-2026-4-001159`](../../../findings/BBH-2026-4-001159/REPORT.md) | `S4` Info | `verified` | `94f5d4017df7d2e5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-001159/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```
