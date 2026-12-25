# [BBH-2026-1-001109] S1 High — Sealed (`FIRO-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `firoorg/firo` (`v0.14.15+`, commit `001f74e4fe`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001109` |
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
| **Plaintext Commitment (`SHA-256`)** | `8bd01363f05a67233487abc652801949d9934b4870804658f57e76d04896093f` |
| **Plaintext Size** | `2507` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001109",
  "key_id": "FIRO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:13Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2507,
  "plaintext_sha256": "8bd01363f05a67233487abc652801949d9934b4870804658f57e76d04896093f",
  "salt_hex": "5a2933621bb53c1e9b68b10327835a1d8e7944a2116638c9a7e5738c1bd508d5",
  "nonce_hex": "844b25e1cfca6d719f1273fe",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001109|2027-01-25T00:00:00Z|8bd01363f05a67233487abc652801949d9934b4870804658f57e76d04896093f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001109 --key-hex <256-hex-char-FIRO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id FIRO-2026 --key-hex <256-hex-char-FIRO-2026-key> --write
```
