# [BBH-2026-1-001110] S1 High — Sealed (`FIRO-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `firoorg/firo` (`v0.14.15+`, commit `001f74e4fe`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001110` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `957ce93be68fdf2dd358e837a8de2a9d2c8b1c270e293746279716a6a5e6a3bb` |
| **Plaintext Size** | `2933` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001110",
  "key_id": "FIRO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:13Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2933,
  "plaintext_sha256": "957ce93be68fdf2dd358e837a8de2a9d2c8b1c270e293746279716a6a5e6a3bb",
  "salt_hex": "e8779d9352b02e3e6137f7d8b021cb429cc33d79c08ed9259af9aded75a05376",
  "nonce_hex": "e8b1cc1ede5f7dbb5b69e89a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001110|2027-01-25T00:00:00Z|957ce93be68fdf2dd358e837a8de2a9d2c8b1c270e293746279716a6a5e6a3bb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001110 --key-hex <256-hex-char-FIRO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id FIRO-2026 --key-hex <256-hex-char-FIRO-2026-key> --write
```
