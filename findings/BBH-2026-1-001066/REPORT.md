# [BBH-2026-1-001066] S1 High — Sealed (`ETC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `etclabscore/core-geth` (`v1.12.24-unstable (Spiral)`, commit `3d6f5039a5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001066` |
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
| **Plaintext Commitment (`SHA-256`)** | `5fa8479c4c63fc1ab5d0e62ccd862dd2781c98beaa5bdc2dfcc9439d82e1fd55` |
| **Plaintext Size** | `4148` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001066",
  "key_id": "ETC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:55Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4148,
  "plaintext_sha256": "5fa8479c4c63fc1ab5d0e62ccd862dd2781c98beaa5bdc2dfcc9439d82e1fd55",
  "salt_hex": "6afdc52f3e326034e16005a7367e1b64fd1e8ae9e6d849e19954f74eedf3a35b",
  "nonce_hex": "8db38323700597337504240c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001066|2027-01-25T00:00:00Z|5fa8479c4c63fc1ab5d0e62ccd862dd2781c98beaa5bdc2dfcc9439d82e1fd55",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001066 --key-hex <256-hex-char-ETC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ETC-2026 --key-hex <256-hex-char-ETC-2026-key> --write
```
