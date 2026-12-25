# [BBH-2026-0-001108] S0 Critical — Sealed (`FIRO-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `firoorg/firo` (`v0.14.15+`, commit `001f74e4fe`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001108` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [firoorg/firo](https://github.com/firoorg/firo) |
| **Pinned Commit** | `001f74e4feb1e1f48da2975ce5b1da38a4949bc3` (`v0.14.15+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:13Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `FIRO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fee5359055dfdb41458709bae040d8732ec9d9e435973dc25ff2c108b3f38aaf` |
| **Plaintext Size** | `4199` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001108",
  "key_id": "FIRO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:13Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4199,
  "plaintext_sha256": "fee5359055dfdb41458709bae040d8732ec9d9e435973dc25ff2c108b3f38aaf",
  "salt_hex": "a4e4b3db4719671c6b12a96a0a2d5de293e069b364f84c928bd2630bc9413f5c",
  "nonce_hex": "490334a6dc5af32afb14624e",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001108|2027-01-25T00:00:00Z|fee5359055dfdb41458709bae040d8732ec9d9e435973dc25ff2c108b3f38aaf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001108 --key-hex <256-hex-char-FIRO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id FIRO-2026 --key-hex <256-hex-char-FIRO-2026-key> --write
```
