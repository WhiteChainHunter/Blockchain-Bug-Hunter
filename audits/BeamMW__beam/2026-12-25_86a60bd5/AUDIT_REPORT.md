# BeamMW/beam — Sealed Proof-of-Audit Index (`BEAM-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 + L8 active; L7 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `BeamMW/beam` (`master (BeamHashIII / BVM)` @ `86a60bd5a2d388e28b00379dc98e68994d78961c`; 6/6 offline C++ + ASan tests and Lean 4.37.1 BeamHashIII PoW theorem passed). All **6 verified findings** (`1 S0` · `4 S1` · `1 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`BEAM-2026`** (fingerprint `SHA-256`: `439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [BeamMW/beam](https://github.com/BeamMW/beam) |
| **Pinned Commit** | `86a60bd5a2d388e28b00379dc98e68994d78961c` (`master (BeamHashIII / BVM)`) |
| **Protocol Architecture** | MimbleWimble + Lelantus-MW Privacy PoW L1 (BeamHashIII / Bulletproofs / ShaderVM Wasm, C++) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`BEAM-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **6** (`1 S0` · `4 S1` · `1 S3` — **all sealed**) |

## Sealed Findings Index (`BEAM-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001132`](../../../findings/BBH-2026-0-001132/REPORT.md) | `S0` Critical | `reported_private` | `3aff4a7f73d9c1c9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001132/REPORT.enc.json) |
| [`BBH-2026-1-001133`](../../../findings/BBH-2026-1-001133/REPORT.md) | `S1` High | `reported_private` | `7d4b5b805eeb5e19...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001133/REPORT.enc.json) |
| [`BBH-2026-1-001134`](../../../findings/BBH-2026-1-001134/REPORT.md) | `S1` High | `reported_private` | `c1fec1474aee2886...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001134/REPORT.enc.json) |
| [`BBH-2026-1-001135`](../../../findings/BBH-2026-1-001135/REPORT.md) | `S1` High | `reported_private` | `348c95e492d0b251...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001135/REPORT.enc.json) |
| [`BBH-2026-1-001136`](../../../findings/BBH-2026-1-001136/REPORT.md) | `S1` High | `reported_private` | `c3f8f11dc225471d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001136/REPORT.enc.json) |
| [`BBH-2026-3-001137`](../../../findings/BBH-2026-3-001137/REPORT.md) | `S3` Low | `reported_private` | `8d059d4242ddf945...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001137/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```
