# [BBH-2026-0-001107] S0 Critical — Sealed (`FIRO-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `firoorg/firo` (`v0.14.15+`, commit `001f74e4fe`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001107` |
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
| **Plaintext Commitment (`SHA-256`)** | `e5f892588613c166cc95546caea52877f6cd5ed451e9f2d62e0e9826ec2d0763` |
| **Plaintext Size** | `3891` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001107",
  "key_id": "FIRO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:13Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3891,
  "plaintext_sha256": "e5f892588613c166cc95546caea52877f6cd5ed451e9f2d62e0e9826ec2d0763",
  "salt_hex": "d0e2134d3b0819774932b286c83ed8149000b3c4c63f24ab6ab6ec37726240f5",
  "nonce_hex": "a9ee21f93ecb2d9b29a9ad54",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001107|2027-01-25T00:00:00Z|e5f892588613c166cc95546caea52877f6cd5ed451e9f2d62e0e9826ec2d0763",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001107 --key-hex <256-hex-char-FIRO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id FIRO-2026 --key-hex <256-hex-char-FIRO-2026-key> --write
```
