# [BBH-2026-3-000926] S3 Low — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000926` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Quantus-Network/chain](https://github.com/Quantus-Network/chain) |
| **Pinned Commit** | `2415b81dff11033dbdaeef1a37e7a572cb58282c` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-23T17:04:58Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `45b9d62bc661145b774fe80595510204c67411075e3fbb22fa6986b38da866c0` |
| **Plaintext Size** | `3377` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000926",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3377,
  "plaintext_sha256": "45b9d62bc661145b774fe80595510204c67411075e3fbb22fa6986b38da866c0",
  "salt_hex": "bc1007254da400591858df5c0892fa01ea9f20f0b91723f281d9129017c3b29b",
  "nonce_hex": "708df1f73be6140737666849",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000926|2027-01-24T00:00:00Z|45b9d62bc661145b774fe80595510204c67411075e3fbb22fa6986b38da866c0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000926 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```
