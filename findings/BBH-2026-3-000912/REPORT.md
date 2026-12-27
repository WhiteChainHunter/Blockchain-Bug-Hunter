# [BBH-2026-3-000912] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000912` |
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
| **Plaintext Commitment (`SHA-256`)** | `4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86` |
| **Plaintext Size** | `2328` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000912",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2328,
  "plaintext_sha256": "4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86",
  "salt_hex": "db602a312a90d07df15942bd8c49041ca7720fe057552ff2b5dbfe03f8916c22",
  "nonce_hex": "631c244ec3a995487fcb2fe2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000912|2027-01-11T00:00:00Z|4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000912 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
