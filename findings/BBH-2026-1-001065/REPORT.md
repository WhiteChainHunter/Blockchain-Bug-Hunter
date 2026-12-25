# [BBH-2026-1-001065] S1 High — Sealed (`ETC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `etclabscore/core-geth` (`v1.12.24-unstable (Spiral)`, commit `3d6f5039a5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001065` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [etclabscore/core-geth](https://github.com/etclabscore/core-geth) |
| **Pinned Commit** | `3d6f5039a58c6176d91ffff0c93f6d19a18752ec` (`v1.12.24-unstable (Spiral)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:55Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ETC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c93e2c0cb94843527eae56a7d3430724cdcf6bce6906a273815109a84e086e12` |
| **Plaintext Size** | `3753` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001065",
  "key_id": "ETC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:55Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3753,
  "plaintext_sha256": "c93e2c0cb94843527eae56a7d3430724cdcf6bce6906a273815109a84e086e12",
  "salt_hex": "5b852b7dc80b67ae45659c2bb24335e6e95f48f6a57c74b6a35bd677371c748f",
  "nonce_hex": "cd3d9e0ba362049622ee1cf1",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001065|2027-01-25T00:00:00Z|c93e2c0cb94843527eae56a7d3430724cdcf6bce6906a273815109a84e086e12",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001065 --key-hex <256-hex-char-ETC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ETC-2026 --key-hex <256-hex-char-ETC-2026-key> --write
```
