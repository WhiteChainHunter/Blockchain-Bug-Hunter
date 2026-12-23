# neuralblockco/neuralblock — Sealed Proof-of-Audit Index (`NEU-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `neuralblockco/neuralblock` (`main`, pinned commit `c09b93f5d7b46a059f5933cfaad98afa4572c2c4`). All **25 verified findings** (`6 S0`, `5 S1`, `9 S2`, `3 S3`, `2 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`NEU-2026`** (fingerprint `SHA-256`: `47c98d23f1b721ed4cf7c752e10ca4b9e3ae84a7e6f7138bc856cf6a915e8ea7`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [neuralblockco/neuralblock](https://github.com/neuralblockco/neuralblock) |
| **Pinned Commit** | `c09b93f5d7b46a059f5933cfaad98afa4572c2c4` (`main`) |
| **Protocol Architecture** | Useful-Work AI-Training PoW L1 (NeuralHash v1.1 Transformer / ASERT / ML-DSA-65 / Compact Fraud Proofs, Rust & C/CUDA) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([neuralblockco/neuralblock#9](https://github.com/neuralblockco/neuralblock/issues/9); PVR disabled on target repo) |
| **Embargo Window** | 15 days — Encrypted (`NEU-2026`), scheduled unlock **`2027-01-07`** |
| **Total Verified Findings** | **25** (`6 S0` · `5 S1` · `9 S2` · `3 S3` · `2 S4` — **all sealed**) |

## Sealed Findings Index (`NEU-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000834`](../../../findings/BBH-2026-0-000834/REPORT.md) | `S0` Critical | `reported_private` | `0e1d0be0dae4b782...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000834/REPORT.enc.json) |
| [`BBH-2026-0-000835`](../../../findings/BBH-2026-0-000835/REPORT.md) | `S0` Critical | `reported_private` | `97d94b44e6de5c59...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000835/REPORT.enc.json) |
| [`BBH-2026-0-000836`](../../../findings/BBH-2026-0-000836/REPORT.md) | `S0` Critical | `reported_private` | `f87f9b55cde48cd9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000836/REPORT.enc.json) |
| [`BBH-2026-0-000837`](../../../findings/BBH-2026-0-000837/REPORT.md) | `S0` Critical | `reported_private` | `01b7bf088a5b9e91...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000837/REPORT.enc.json) |
| [`BBH-2026-0-000838`](../../../findings/BBH-2026-0-000838/REPORT.md) | `S0` Critical | `reported_private` | `481f3a9149350755...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000838/REPORT.enc.json) |
| [`BBH-2026-0-000839`](../../../findings/BBH-2026-0-000839/REPORT.md) | `S0` Critical | `reported_private` | `28a52c233505a9bd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000839/REPORT.enc.json) |
| [`BBH-2026-1-000840`](../../../findings/BBH-2026-1-000840/REPORT.md) | `S1` High | `reported_private` | `bdf49142727e3957...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000840/REPORT.enc.json) |
| [`BBH-2026-1-000841`](../../../findings/BBH-2026-1-000841/REPORT.md) | `S1` High | `reported_private` | `c5add44a2933a67e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000841/REPORT.enc.json) |
| [`BBH-2026-1-000842`](../../../findings/BBH-2026-1-000842/REPORT.md) | `S1` High | `reported_private` | `743e57c14d0585a9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000842/REPORT.enc.json) |
| [`BBH-2026-1-000843`](../../../findings/BBH-2026-1-000843/REPORT.md) | `S1` High | `reported_private` | `db8eaeb59a372e21...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000843/REPORT.enc.json) |
| [`BBH-2026-1-000844`](../../../findings/BBH-2026-1-000844/REPORT.md) | `S1` High | `reported_private` | `4a63c2afd1b930b8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000844/REPORT.enc.json) |
| [`BBH-2026-2-000845`](../../../findings/BBH-2026-2-000845/REPORT.md) | `S2` Medium | `reported_private` | `f97a004eb10d40c8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000845/REPORT.enc.json) |
| [`BBH-2026-2-000846`](../../../findings/BBH-2026-2-000846/REPORT.md) | `S2` Medium | `reported_private` | `be6e07027b36c72a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000846/REPORT.enc.json) |
| [`BBH-2026-2-000847`](../../../findings/BBH-2026-2-000847/REPORT.md) | `S2` Medium | `reported_private` | `6fd5201b3502da7e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000847/REPORT.enc.json) |
| [`BBH-2026-2-000848`](../../../findings/BBH-2026-2-000848/REPORT.md) | `S2` Medium | `reported_private` | `6500ad3e85af5237...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000848/REPORT.enc.json) |
| [`BBH-2026-2-000849`](../../../findings/BBH-2026-2-000849/REPORT.md) | `S2` Medium | `reported_private` | `98dde4c19ea94b11...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000849/REPORT.enc.json) |
| [`BBH-2026-2-000850`](../../../findings/BBH-2026-2-000850/REPORT.md) | `S2` Medium | `reported_private` | `afb8f078f235533e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000850/REPORT.enc.json) |
| [`BBH-2026-2-000851`](../../../findings/BBH-2026-2-000851/REPORT.md) | `S2` Medium | `reported_private` | `0e7a51b45e8a1864...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000851/REPORT.enc.json) |
| [`BBH-2026-2-000852`](../../../findings/BBH-2026-2-000852/REPORT.md) | `S2` Medium | `reported_private` | `1e5949fa24d693af...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000852/REPORT.enc.json) |
| [`BBH-2026-2-000853`](../../../findings/BBH-2026-2-000853/REPORT.md) | `S2` Medium | `reported_private` | `60e0055307844370...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000853/REPORT.enc.json) |
| [`BBH-2026-3-000854`](../../../findings/BBH-2026-3-000854/REPORT.md) | `S3` Low | `reported_private` | `75ba703f45804e5f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000854/REPORT.enc.json) |
| [`BBH-2026-3-000855`](../../../findings/BBH-2026-3-000855/REPORT.md) | `S3` Low | `reported_private` | `95d32f5548f42761...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000855/REPORT.enc.json) |
| [`BBH-2026-3-000856`](../../../findings/BBH-2026-3-000856/REPORT.md) | `S3` Low | `reported_private` | `c0d9ba830fd7c98e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000856/REPORT.enc.json) |
| [`BBH-2026-4-000857`](../../../findings/BBH-2026-4-000857/REPORT.md) | `S4` Info | `reported_private` | `f300679d391d0bca...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000857/REPORT.enc.json) |
| [`BBH-2026-4-000858`](../../../findings/BBH-2026-4-000858/REPORT.md) | `S4` Info | `reported_private` | `5156ec2c6357e1e9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000858/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
