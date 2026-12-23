# kaspanet/rusty-kaspa — Sealed Proof-of-Audit Index (`KASPA-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `kaspanet/rusty-kaspa` (`v2.3.0`, pinned commit `2607c4629fe3eddad4e957247c6955358fc96e04`). All **25 verified findings** (`1 S0`, `8 S1`, `10 S2`, `6 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`KASPA-2026`** (fingerprint `SHA-256`: `556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) |
| **Pinned Commit** | `2607c4629fe3eddad4e957247c6955358fc96e04` (`v2.3.0`) |
| **Protocol Architecture** | UTXO BlockDAG L1 PoW (GHOSTDAG / kHeavyHash, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-v596-xhgr-7pg9](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9)) |
| **Embargo Window** | 6 months — Encrypted (`KASPA-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **25** (`1 S0` · `8 S1` · `10 S2` · `6 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`KASPA-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000479`](../../../findings/BBH-2026-0-000479/REPORT.md) | `S0` Critical | `reported_private` | `001fc55f0d1cff66...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000479/REPORT.enc.json) |
| [`BBH-2026-1-000480`](../../../findings/BBH-2026-1-000480/REPORT.md) | `S1` High | `reported_private` | `62d6d6754619f6fa...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000480/REPORT.enc.json) |
| [`BBH-2026-1-000481`](../../../findings/BBH-2026-1-000481/REPORT.md) | `S1` High | `reported_private` | `8e11bb2e79d9fa6e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000481/REPORT.enc.json) |
| [`BBH-2026-1-000482`](../../../findings/BBH-2026-1-000482/REPORT.md) | `S1` High | `reported_private` | `5cd0133926dd22a7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000482/REPORT.enc.json) |
| [`BBH-2026-1-000483`](../../../findings/BBH-2026-1-000483/REPORT.md) | `S1` High | `reported_private` | `10a12e9c36acc29c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000483/REPORT.enc.json) |
| [`BBH-2026-1-000484`](../../../findings/BBH-2026-1-000484/REPORT.md) | `S1` High | `reported_private` | `df474e7bb786e8af...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000484/REPORT.enc.json) |
| [`BBH-2026-1-000485`](../../../findings/BBH-2026-1-000485/REPORT.md) | `S1` High | `reported_private` | `0dc14418313a03c4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000485/REPORT.enc.json) |
| [`BBH-2026-1-000486`](../../../findings/BBH-2026-1-000486/REPORT.md) | `S1` High | `reported_private` | `ccda2263083397a5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000486/REPORT.enc.json) |
| [`BBH-2026-1-000487`](../../../findings/BBH-2026-1-000487/REPORT.md) | `S1` High | `reported_private` | `8c07ca81b15320a2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000487/REPORT.enc.json) |
| [`BBH-2026-2-000488`](../../../findings/BBH-2026-2-000488/REPORT.md) | `S2` Medium | `reported_private` | `26faaaa859a8bd09...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000488/REPORT.enc.json) |
| [`BBH-2026-2-000489`](../../../findings/BBH-2026-2-000489/REPORT.md) | `S2` Medium | `reported_private` | `9dbb4c579e96a120...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000489/REPORT.enc.json) |
| [`BBH-2026-2-000490`](../../../findings/BBH-2026-2-000490/REPORT.md) | `S2` Medium | `reported_private` | `756d3c616c092fc4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000490/REPORT.enc.json) |
| [`BBH-2026-2-000491`](../../../findings/BBH-2026-2-000491/REPORT.md) | `S2` Medium | `reported_private` | `08d8985378d664ba...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000491/REPORT.enc.json) |
| [`BBH-2026-2-000492`](../../../findings/BBH-2026-2-000492/REPORT.md) | `S2` Medium | `reported_private` | `39fe97dce82b65b2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000492/REPORT.enc.json) |
| [`BBH-2026-2-000493`](../../../findings/BBH-2026-2-000493/REPORT.md) | `S2` Medium | `reported_private` | `3623d9765b797bbb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000493/REPORT.enc.json) |
| [`BBH-2026-2-000494`](../../../findings/BBH-2026-2-000494/REPORT.md) | `S2` Medium | `reported_private` | `1f7a1633733b0f93...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000494/REPORT.enc.json) |
| [`BBH-2026-2-000495`](../../../findings/BBH-2026-2-000495/REPORT.md) | `S2` Medium | `reported_private` | `20444e760997b808...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000495/REPORT.enc.json) |
| [`BBH-2026-2-000496`](../../../findings/BBH-2026-2-000496/REPORT.md) | `S2` Medium | `reported_private` | `2c84166485f18bdc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000496/REPORT.enc.json) |
| [`BBH-2026-2-000497`](../../../findings/BBH-2026-2-000497/REPORT.md) | `S2` Medium | `reported_private` | `c16b382f03862d8f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000497/REPORT.enc.json) |
| [`BBH-2026-3-000498`](../../../findings/BBH-2026-3-000498/REPORT.md) | `S3` Low | `reported_private` | `6342b67e3a338970...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000498/REPORT.enc.json) |
| [`BBH-2026-3-000499`](../../../findings/BBH-2026-3-000499/REPORT.md) | `S3` Low | `reported_private` | `7514b74723dd1de5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000499/REPORT.enc.json) |
| [`BBH-2026-3-000500`](../../../findings/BBH-2026-3-000500/REPORT.md) | `S3` Low | `reported_private` | `e9fa459c4bc1d167...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000500/REPORT.enc.json) |
| [`BBH-2026-3-000501`](../../../findings/BBH-2026-3-000501/REPORT.md) | `S3` Low | `reported_private` | `57b58cc578ca3b08...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000501/REPORT.enc.json) |
| [`BBH-2026-3-000502`](../../../findings/BBH-2026-3-000502/REPORT.md) | `S3` Low | `reported_private` | `d8a224d805edf0c8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000502/REPORT.enc.json) |
| [`BBH-2026-3-000503`](../../../findings/BBH-2026-3-000503/REPORT.md) | `S3` Low | `reported_private` | `aec0bf0bc9d71647...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000503/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
