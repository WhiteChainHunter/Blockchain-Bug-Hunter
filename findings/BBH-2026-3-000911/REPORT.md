# [BBH-2026-3-000911] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000911` |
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
| **Plaintext Commitment (`SHA-256`)** | `a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c` |
| **Plaintext Size** | `2312` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000911",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2312,
  "plaintext_sha256": "a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c",
  "salt_hex": "ee27d6e4c9fb90db2e5fb03e2eaf1841e6cfaf6a832bfd8e06e6a46b1a822698",
  "nonce_hex": "e2e9cdd1d79519cb4a350951",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000911|2027-01-11T00:00:00Z|a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000911 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
