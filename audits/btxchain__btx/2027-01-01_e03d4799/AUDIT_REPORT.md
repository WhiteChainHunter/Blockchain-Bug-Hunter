# btxchain/btx — Sealed Proof-of-Audit Index (`BTX-2027`)

> **Time-Locked Proof-of-Audit (7-Day Embargo Until `2027-01-08`)**: Purely defensive 8-layer (`L1`–`L8`: all 8 layers active/audited including L4 Lean 4 PoW soundness proof, L7 Post-Quantum ML-DSA-44/SLH-DSA-128s audit, and staged L8 FRI/AIR audit) white-box security audit of `btxchain/btx` (`v0.34.20` @ `e03d47993a3b3e38a37db5a40d70c6adff0cb41a`; all 20/20 offline C++20/Python verification unit tests against unmodified upstream static libraries and the Lean 4 live mainnet PoW soundness proof passed with `exit 0`, `0 sorry`, `0 admit`, `0 custom axioms`). All **17 verified findings** (`2 S0` · `7 S1` · `7 S2` · `1 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`BTX-2027`** (fingerprint `SHA-256`: `4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [btxchain/btx](https://github.com/btxchain/btx) |
| **Pinned Commit** | `e03d47993a3b3e38a37db5a40d70c6adff0cb41a` (`v0.34.20`) |
| **Protocol Architecture** | Post-Quantum UTXO PoW + AI Infrastructure L1 (MatMul v4.7 ENC_RC / ASERT / P2MR ML-DSA-44 & SLH-DSA-128s / CTV+CSFS / Dandelion++ / ModelNet, C++/Solidity) |
| **Audit Date** | `2027-01-01` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (delivered `2027-01-01`; Advisory ID withheld during embargo) |
| **Embargo Window** | 7 days — Encrypted (`BTX-2027`), scheduled unlock **`2027-01-08`** (extendable upon active maintainer triage) |
| **L4 Lean 4 PoW Soundness** | `Proved Sound (Machine-Checked, exit 0, 0 sorry, 0 admit, 0 custom axioms)` |
| **Total Verified Findings** | **17** (`2 S0` · `7 S1` · `7 S2` · `1 S3` — **all sealed**) |

## Sealed Findings Index (`BTX-2027` · Unlockable `2027-01-08`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2027-0-001172`](../../../findings/BBH-2027-0-001172/REPORT.md) | `S0` Critical | `pvr_submitted` | `288e11dfdca6bbfe...` | [`REPORT.enc.json`](../../../findings/BBH-2027-0-001172/REPORT.enc.json) |
| [`BBH-2027-0-001173`](../../../findings/BBH-2027-0-001173/REPORT.md) | `S0` Critical | `pvr_submitted` | `65c0ad4ec2e82099...` | [`REPORT.enc.json`](../../../findings/BBH-2027-0-001173/REPORT.enc.json) |
| [`BBH-2027-1-001174`](../../../findings/BBH-2027-1-001174/REPORT.md) | `S1` High | `pvr_submitted` | `35ffc460220721ef...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001174/REPORT.enc.json) |
| [`BBH-2027-1-001175`](../../../findings/BBH-2027-1-001175/REPORT.md) | `S1` High | `pvr_submitted` | `e7acb63a33856546...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001175/REPORT.enc.json) |
| [`BBH-2027-1-001176`](../../../findings/BBH-2027-1-001176/REPORT.md) | `S1` High | `pvr_submitted` | `8b96bbf4a018322d...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001176/REPORT.enc.json) |
| [`BBH-2027-1-001177`](../../../findings/BBH-2027-1-001177/REPORT.md) | `S1` High | `pvr_submitted` | `ec65ae4dcf43546c...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001177/REPORT.enc.json) |
| [`BBH-2027-1-001178`](../../../findings/BBH-2027-1-001178/REPORT.md) | `S1` High | `pvr_submitted` | `059c2c0a54093c84...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001178/REPORT.enc.json) |
| [`BBH-2027-1-001179`](../../../findings/BBH-2027-1-001179/REPORT.md) | `S1` High | `pvr_submitted` | `712b9f8c64b6db36...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001179/REPORT.enc.json) |
| [`BBH-2027-1-001180`](../../../findings/BBH-2027-1-001180/REPORT.md) | `S1` High | `pvr_submitted` | `eac33330731896fa...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001180/REPORT.enc.json) |
| [`BBH-2027-2-001181`](../../../findings/BBH-2027-2-001181/REPORT.md) | `S2` Medium | `pvr_submitted` | `5f1a270a4e49b29e...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001181/REPORT.enc.json) |
| [`BBH-2027-2-001182`](../../../findings/BBH-2027-2-001182/REPORT.md) | `S2` Medium | `pvr_submitted` | `fba4dbdec6b16949...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001182/REPORT.enc.json) |
| [`BBH-2027-2-001183`](../../../findings/BBH-2027-2-001183/REPORT.md) | `S2` Medium | `pvr_submitted` | `3d4a49509e726b5f...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001183/REPORT.enc.json) |
| [`BBH-2027-2-001184`](../../../findings/BBH-2027-2-001184/REPORT.md) | `S2` Medium | `pvr_submitted` | `773f775273f73e3d...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001184/REPORT.enc.json) |
| [`BBH-2027-2-001185`](../../../findings/BBH-2027-2-001185/REPORT.md) | `S2` Medium | `pvr_submitted` | `0a418dacb99f1cf0...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001185/REPORT.enc.json) |
| [`BBH-2027-2-001186`](../../../findings/BBH-2027-2-001186/REPORT.md) | `S2` Medium | `pvr_submitted` | `9476df900385a9c7...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001186/REPORT.enc.json) |
| [`BBH-2027-2-001187`](../../../findings/BBH-2027-2-001187/REPORT.md) | `S2` Medium | `pvr_submitted` | `1118dd12c53f1aa5...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001187/REPORT.enc.json) |
| [`BBH-2027-3-001188`](../../../findings/BBH-2027-3-001188/REPORT.md) | `S3` Low | `pvr_submitted` | `2cc3b8b197d72e2a...` | [`REPORT.enc.json`](../../../findings/BBH-2027-3-001188/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
