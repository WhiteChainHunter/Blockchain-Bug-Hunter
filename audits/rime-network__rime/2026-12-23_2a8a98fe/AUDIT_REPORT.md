# rime-network/rime — Sealed Proof-of-Audit Index (`RIME-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `rime-network/rime` (`main`, pinned commit `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5`). All **18 verified findings** (`0 S0`, `6 S1`, `7 S2`, `5 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`RIME-2026`** (fingerprint `SHA-256`: `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Protocol Architecture** | Post-Quantum UTXO PoW L1 (RandomX v1 / ASERT / NIST ML-DSA & SLH-DSA / Hybrid X25519+ML-KEM-768 P2P, Rust) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 15 days — Encrypted (`RIME-2026`), scheduled unlock **`2027-01-07`** |
| **Total Verified Findings** | **18** (`0 S0` · `6 S1` · `7 S2` · `5 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`RIME-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000798`](../../../findings/BBH-2026-1-000798/REPORT.md) | `S1` High | `reported_private` | `692abb6adb94fef7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000798/REPORT.enc.json) |
| [`BBH-2026-1-000799`](../../../findings/BBH-2026-1-000799/REPORT.md) | `S1` High | `reported_private` | `3f4c8fe33cc31660...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000799/REPORT.enc.json) |
| [`BBH-2026-1-000800`](../../../findings/BBH-2026-1-000800/REPORT.md) | `S1` High | `reported_private` | `3fc7d9dadcdab04f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000800/REPORT.enc.json) |
| [`BBH-2026-1-000801`](../../../findings/BBH-2026-1-000801/REPORT.md) | `S1` High | `reported_private` | `9e00664299b44069...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000801/REPORT.enc.json) |
| [`BBH-2026-1-000802`](../../../findings/BBH-2026-1-000802/REPORT.md) | `S1` High | `reported_private` | `deebe8ced1b0d4e6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000802/REPORT.enc.json) |
| [`BBH-2026-1-000803`](../../../findings/BBH-2026-1-000803/REPORT.md) | `S1` High | `reported_private` | `2cada4822c30f671...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000803/REPORT.enc.json) |
| [`BBH-2026-2-000804`](../../../findings/BBH-2026-2-000804/REPORT.md) | `S2` Medium | `reported_private` | `85c62bda8d8cccd9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000804/REPORT.enc.json) |
| [`BBH-2026-2-000805`](../../../findings/BBH-2026-2-000805/REPORT.md) | `S2` Medium | `reported_private` | `2c2529d7e437cbe4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000805/REPORT.enc.json) |
| [`BBH-2026-2-000806`](../../../findings/BBH-2026-2-000806/REPORT.md) | `S2` Medium | `reported_private` | `9ec34e188b0e8db3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000806/REPORT.enc.json) |
| [`BBH-2026-2-000807`](../../../findings/BBH-2026-2-000807/REPORT.md) | `S2` Medium | `reported_private` | `9451d424b139e054...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000807/REPORT.enc.json) |
| [`BBH-2026-2-000808`](../../../findings/BBH-2026-2-000808/REPORT.md) | `S2` Medium | `reported_private` | `2a3bca37aa06c85c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000808/REPORT.enc.json) |
| [`BBH-2026-2-000809`](../../../findings/BBH-2026-2-000809/REPORT.md) | `S2` Medium | `reported_private` | `caf418858d89c49f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000809/REPORT.enc.json) |
| [`BBH-2026-2-000810`](../../../findings/BBH-2026-2-000810/REPORT.md) | `S2` Medium | `reported_private` | `b7945f5b9e17a131...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000810/REPORT.enc.json) |
| [`BBH-2026-3-000811`](../../../findings/BBH-2026-3-000811/REPORT.md) | `S3` Low | `reported_private` | `df4b8aad2eb0dacc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000811/REPORT.enc.json) |
| [`BBH-2026-3-000812`](../../../findings/BBH-2026-3-000812/REPORT.md) | `S3` Low | `reported_private` | `b7ac731393265959...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000812/REPORT.enc.json) |
| [`BBH-2026-3-000813`](../../../findings/BBH-2026-3-000813/REPORT.md) | `S3` Low | `reported_private` | `5abe317bd67a4efa...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000813/REPORT.enc.json) |
| [`BBH-2026-3-000814`](../../../findings/BBH-2026-3-000814/REPORT.md) | `S3` Low | `reported_private` | `189bdf19f0438fb1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000814/REPORT.enc.json) |
| [`BBH-2026-3-000815`](../../../findings/BBH-2026-3-000815/REPORT.md) | `S3` Low | `reported_private` | `d2f88b3dde8a6fa2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000815/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
