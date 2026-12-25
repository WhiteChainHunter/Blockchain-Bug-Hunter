# [BBH-2026-3-001064] S3 Low — Sealed (`ZEC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `ZcashFoundation/zebra` (`main (NU6.1–NU8)`, commit `42a0218c69`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001064` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ZcashFoundation/zebra](https://github.com/ZcashFoundation/zebra) |
| **Pinned Commit** | `42a0218c6989c665aa28cce9c634e9777cbb8bc8` (`main (NU6.1–NU8)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:52Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZEC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f97e79e5e89b09adaa4b790f78049aa0f833976bc7d4b853dc644f4bb9d5c290` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b290624c7c9fcd92e06e232ccdeb16c566f41c34ae401937ba298cac5d23561b` |
| **Plaintext Size** | `5357` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001064",
  "key_id": "ZEC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f97e79e5e89b09adaa4b790f78049aa0f833976bc7d4b853dc644f4bb9d5c290",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:52Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5357,
  "plaintext_sha256": "b290624c7c9fcd92e06e232ccdeb16c566f41c34ae401937ba298cac5d23561b",
  "salt_hex": "3c56d402ea17d6a08af46d58a3c2fa1253b161404d8dc2e0ae7a6dd2afa95271",
  "nonce_hex": "f23085a8dec20d6e3c170435",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001064|2027-01-25T00:00:00Z|b290624c7c9fcd92e06e232ccdeb16c566f41c34ae401937ba298cac5d23561b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001064 --key-hex <256-hex-char-ZEC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZEC-2026 --key-hex <256-hex-char-ZEC-2026-key> --write
```
