# [BBH-2026-2-001063] S2 Medium — Sealed (`ZEC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `ZcashFoundation/zebra` (`main (NU6.1–NU8)`, commit `42a0218c69`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001063` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `6990c4ccb9ade69600c2e8ab0c4a3684c070f97fbe85128e84fe9b50d8461c1c` |
| **Plaintext Size** | `5102` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001063",
  "key_id": "ZEC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f97e79e5e89b09adaa4b790f78049aa0f833976bc7d4b853dc644f4bb9d5c290",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:52Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5102,
  "plaintext_sha256": "6990c4ccb9ade69600c2e8ab0c4a3684c070f97fbe85128e84fe9b50d8461c1c",
  "salt_hex": "2d36c5c7f8e6a87d13ee079242dfeed5d341d4ad710b9532cb95e362639e391f",
  "nonce_hex": "7031c6baf7b5b835c4dbf7b9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001063|2027-01-25T00:00:00Z|6990c4ccb9ade69600c2e8ab0c4a3684c070f97fbe85128e84fe9b50d8461c1c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001063 --key-hex <256-hex-char-ZEC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZEC-2026 --key-hex <256-hex-char-ZEC-2026-key> --write
```
