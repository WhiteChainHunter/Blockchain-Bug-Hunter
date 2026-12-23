# SilasEigen/neb — Sealed Proof-of-Audit Index (`NEB-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `SilasEigen/neb` (`main`, pinned commit `3950ddad91b69abd40a4da73cc2f4d1cab35f81f`). All **26 verified findings** (`2 S0`, `6 S1`, `11 S2`, `5 S3`, `2 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`NEB-2026`** (fingerprint `SHA-256`: `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Protocol Architecture** | Useful-Work ML-PoW L1 (nebhash-v2 / KEP1 CNN / ASERT / Post-Quantum Locks & SHA-512 STARK, Rust & C/CUDA) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 15 days — Encrypted (`NEB-2026`), scheduled unlock **`2027-01-07`** |
| **Total Verified Findings** | **26** (`2 S0` · `6 S1` · `11 S2` · `5 S3` · `2 S4` — **all sealed**) |

## Sealed Findings Index (`NEB-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000728`](../../../findings/BBH-2026-0-000728/REPORT.md) | `S0` Critical | `reported_private` | `e9c97f4d3d5f0264...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000728/REPORT.enc.json) |
| [`BBH-2026-0-000729`](../../../findings/BBH-2026-0-000729/REPORT.md) | `S0` Critical | `reported_private` | `18d75a93dfe5daee...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000729/REPORT.enc.json) |
| [`BBH-2026-1-000730`](../../../findings/BBH-2026-1-000730/REPORT.md) | `S1` High | `reported_private` | `2f0a054d15196d3a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000730/REPORT.enc.json) |
| [`BBH-2026-1-000731`](../../../findings/BBH-2026-1-000731/REPORT.md) | `S1` High | `reported_private` | `b97b5e3402034d09...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000731/REPORT.enc.json) |
| [`BBH-2026-1-000732`](../../../findings/BBH-2026-1-000732/REPORT.md) | `S1` High | `reported_private` | `ef54c24a6b14cddd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000732/REPORT.enc.json) |
| [`BBH-2026-1-000733`](../../../findings/BBH-2026-1-000733/REPORT.md) | `S1` High | `reported_private` | `f69a7b708c54c104...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000733/REPORT.enc.json) |
| [`BBH-2026-1-000734`](../../../findings/BBH-2026-1-000734/REPORT.md) | `S1` High | `reported_private` | `22108e4e7a93ca2c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000734/REPORT.enc.json) |
| [`BBH-2026-1-000735`](../../../findings/BBH-2026-1-000735/REPORT.md) | `S1` High | `reported_private` | `19733aeae5109993...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000735/REPORT.enc.json) |
| [`BBH-2026-2-000736`](../../../findings/BBH-2026-2-000736/REPORT.md) | `S2` Medium | `reported_private` | `c1585b040bc26ccc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000736/REPORT.enc.json) |
| [`BBH-2026-2-000737`](../../../findings/BBH-2026-2-000737/REPORT.md) | `S2` Medium | `reported_private` | `aa39d01bb98061ed...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000737/REPORT.enc.json) |
| [`BBH-2026-2-000738`](../../../findings/BBH-2026-2-000738/REPORT.md) | `S2` Medium | `reported_private` | `76740aed93161db7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000738/REPORT.enc.json) |
| [`BBH-2026-2-000739`](../../../findings/BBH-2026-2-000739/REPORT.md) | `S2` Medium | `reported_private` | `4647dd8374e8db39...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000739/REPORT.enc.json) |
| [`BBH-2026-2-000740`](../../../findings/BBH-2026-2-000740/REPORT.md) | `S2` Medium | `reported_private` | `2470dba70a1a5b2f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000740/REPORT.enc.json) |
| [`BBH-2026-2-000741`](../../../findings/BBH-2026-2-000741/REPORT.md) | `S2` Medium | `reported_private` | `53f1d60509385293...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000741/REPORT.enc.json) |
| [`BBH-2026-2-000742`](../../../findings/BBH-2026-2-000742/REPORT.md) | `S2` Medium | `reported_private` | `2cdca7ae704462ff...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000742/REPORT.enc.json) |
| [`BBH-2026-2-000743`](../../../findings/BBH-2026-2-000743/REPORT.md) | `S2` Medium | `reported_private` | `47ee6ca8f5e6c24b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000743/REPORT.enc.json) |
| [`BBH-2026-2-000744`](../../../findings/BBH-2026-2-000744/REPORT.md) | `S2` Medium | `reported_private` | `aa33fab609bed6a2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000744/REPORT.enc.json) |
| [`BBH-2026-2-000745`](../../../findings/BBH-2026-2-000745/REPORT.md) | `S2` Medium | `reported_private` | `6c6fad2335a272fd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000745/REPORT.enc.json) |
| [`BBH-2026-2-000746`](../../../findings/BBH-2026-2-000746/REPORT.md) | `S2` Medium | `reported_private` | `e7396328ef1eb689...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000746/REPORT.enc.json) |
| [`BBH-2026-3-000747`](../../../findings/BBH-2026-3-000747/REPORT.md) | `S3` Low | `reported_private` | `d0de4f53cd88572d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000747/REPORT.enc.json) |
| [`BBH-2026-3-000748`](../../../findings/BBH-2026-3-000748/REPORT.md) | `S3` Low | `reported_private` | `66e7994289156044...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000748/REPORT.enc.json) |
| [`BBH-2026-3-000749`](../../../findings/BBH-2026-3-000749/REPORT.md) | `S3` Low | `reported_private` | `d176f0f2aaa5353b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000749/REPORT.enc.json) |
| [`BBH-2026-3-000750`](../../../findings/BBH-2026-3-000750/REPORT.md) | `S3` Low | `reported_private` | `f25232c6f6d6933f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000750/REPORT.enc.json) |
| [`BBH-2026-3-000751`](../../../findings/BBH-2026-3-000751/REPORT.md) | `S3` Low | `reported_private` | `9383385c60690009...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000751/REPORT.enc.json) |
| [`BBH-2026-4-000752`](../../../findings/BBH-2026-4-000752/REPORT.md) | `S4` Info | `reported_private` | `25500fd3a6200a99...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000752/REPORT.enc.json) |
| [`BBH-2026-4-000753`](../../../findings/BBH-2026-4-000753/REPORT.md) | `S4` Info | `reported_private` | `711fa2b6c9fe06f1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000753/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
