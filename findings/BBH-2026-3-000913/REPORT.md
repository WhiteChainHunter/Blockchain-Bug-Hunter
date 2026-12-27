# [BBH-2026-3-000913] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000913` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-27T05:51:31Z` -> Scheduled Unlock `2027-01-11`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c` |
| **Plaintext Size** | `2700` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000913",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2700,
  "plaintext_sha256": "0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c",
  "salt_hex": "3d863b459272c7065220a4d91fda615fdafa490213dc54f7071e0df2d7eca8a3",
  "nonce_hex": "e528bbfb167fc9aea7455ca0",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000913|2027-01-11T00:00:00Z|0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000913 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
