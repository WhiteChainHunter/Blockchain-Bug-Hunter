# Quantova/Quantova-Chain — Sealed Proof-of-Audit Index (`QTV-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `Quantova/Quantova-Chain` (`v0.18.6`, pinned commit `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1`). All **27 verified findings** (`0 S0`, `6 S1`, `10 S2`, `11 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`QTV-2026`** (fingerprint `SHA-256`: `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Protocol Architecture** | Post-Quantum L1 PoS/BFT (ML-DSA / EVM / Cross-Chain Bridge, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Embargo Window** | 6 months — Encrypted (`QTV-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **27** (`0 S0` · `6 S1` · `10 S2` · `11 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`QTV-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000701`](../../../findings/BBH-2026-1-000701/REPORT.md) | `S1` High | `reported_private` | `ff42e2a5458a58b1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000701/REPORT.enc.json) |
| [`BBH-2026-1-000702`](../../../findings/BBH-2026-1-000702/REPORT.md) | `S1` High | `reported_private` | `a6e326f5b37a3468...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000702/REPORT.enc.json) |
| [`BBH-2026-1-000703`](../../../findings/BBH-2026-1-000703/REPORT.md) | `S1` High | `reported_private` | `afec3fa5dd892f71...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000703/REPORT.enc.json) |
| [`BBH-2026-1-000704`](../../../findings/BBH-2026-1-000704/REPORT.md) | `S1` High | `reported_private` | `2fda7c10f2ab07bb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000704/REPORT.enc.json) |
| [`BBH-2026-1-000705`](../../../findings/BBH-2026-1-000705/REPORT.md) | `S1` High | `reported_private` | `5f4cc6c5831574a2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000705/REPORT.enc.json) |
| [`BBH-2026-1-000706`](../../../findings/BBH-2026-1-000706/REPORT.md) | `S1` High | `reported_private` | `90e85d61f64ddaf5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000706/REPORT.enc.json) |
| [`BBH-2026-2-000707`](../../../findings/BBH-2026-2-000707/REPORT.md) | `S2` Medium | `reported_private` | `1b7553f0f76478ed...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000707/REPORT.enc.json) |
| [`BBH-2026-2-000708`](../../../findings/BBH-2026-2-000708/REPORT.md) | `S2` Medium | `reported_private` | `df695e6b3dc6aedc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000708/REPORT.enc.json) |
| [`BBH-2026-2-000709`](../../../findings/BBH-2026-2-000709/REPORT.md) | `S2` Medium | `reported_private` | `0208e7f468d009f2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000709/REPORT.enc.json) |
| [`BBH-2026-2-000710`](../../../findings/BBH-2026-2-000710/REPORT.md) | `S2` Medium | `reported_private` | `7c55b62906197afc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000710/REPORT.enc.json) |
| [`BBH-2026-2-000711`](../../../findings/BBH-2026-2-000711/REPORT.md) | `S2` Medium | `reported_private` | `3b7c7fd612037b58...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000711/REPORT.enc.json) |
| [`BBH-2026-2-000712`](../../../findings/BBH-2026-2-000712/REPORT.md) | `S2` Medium | `reported_private` | `755e26ce31066a07...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000712/REPORT.enc.json) |
| [`BBH-2026-2-000713`](../../../findings/BBH-2026-2-000713/REPORT.md) | `S2` Medium | `reported_private` | `b00304dcf545727d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000713/REPORT.enc.json) |
| [`BBH-2026-2-000714`](../../../findings/BBH-2026-2-000714/REPORT.md) | `S2` Medium | `reported_private` | `a273f2c2ea3fe60c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000714/REPORT.enc.json) |
| [`BBH-2026-2-000715`](../../../findings/BBH-2026-2-000715/REPORT.md) | `S2` Medium | `reported_private` | `9a746189da3667cb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000715/REPORT.enc.json) |
| [`BBH-2026-2-000716`](../../../findings/BBH-2026-2-000716/REPORT.md) | `S2` Medium | `reported_private` | `a6ba515d63b25109...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000716/REPORT.enc.json) |
| [`BBH-2026-3-000717`](../../../findings/BBH-2026-3-000717/REPORT.md) | `S3` Low | `reported_private` | `f5d636c746f845f5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000717/REPORT.enc.json) |
| [`BBH-2026-3-000718`](../../../findings/BBH-2026-3-000718/REPORT.md) | `S3` Low | `reported_private` | `49bfc56e93205ceb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000718/REPORT.enc.json) |
| [`BBH-2026-3-000719`](../../../findings/BBH-2026-3-000719/REPORT.md) | `S3` Low | `reported_private` | `ae435804974e7dad...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000719/REPORT.enc.json) |
| [`BBH-2026-3-000720`](../../../findings/BBH-2026-3-000720/REPORT.md) | `S3` Low | `reported_private` | `c1101c2ad7bce627...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000720/REPORT.enc.json) |
| [`BBH-2026-3-000721`](../../../findings/BBH-2026-3-000721/REPORT.md) | `S3` Low | `reported_private` | `71b327d6e313b00a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000721/REPORT.enc.json) |
| [`BBH-2026-3-000722`](../../../findings/BBH-2026-3-000722/REPORT.md) | `S3` Low | `reported_private` | `23a5a417e687bbc5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000722/REPORT.enc.json) |
| [`BBH-2026-3-000723`](../../../findings/BBH-2026-3-000723/REPORT.md) | `S3` Low | `reported_private` | `1279b40e19d47c57...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000723/REPORT.enc.json) |
| [`BBH-2026-3-000724`](../../../findings/BBH-2026-3-000724/REPORT.md) | `S3` Low | `reported_private` | `6c1b4f3bc214aff0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000724/REPORT.enc.json) |
| [`BBH-2026-3-000725`](../../../findings/BBH-2026-3-000725/REPORT.md) | `S3` Low | `reported_private` | `14a478cfde302e29...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000725/REPORT.enc.json) |
| [`BBH-2026-3-000726`](../../../findings/BBH-2026-3-000726/REPORT.md) | `S3` Low | `reported_private` | `afbff3c01b498a1d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000726/REPORT.enc.json) |
| [`BBH-2026-3-000727`](../../../findings/BBH-2026-3-000727/REPORT.md) | `S3` Low | `reported_private` | `b0c47c99db003003...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000727/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
