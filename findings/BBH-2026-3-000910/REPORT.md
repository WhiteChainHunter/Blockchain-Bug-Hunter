# [BBH-2026-3-000910] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000910` |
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
| **Plaintext Commitment (`SHA-256`)** | `c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10` |
| **Plaintext Size** | `2296` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000910",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2296,
  "plaintext_sha256": "c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10",
  "salt_hex": "20ec780757af016719e94b0fdf9ba9dfb278188eaa90d5613ad913ad4f22338c",
  "nonce_hex": "78100ae89b4843470fb0e664",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000910|2027-01-11T00:00:00Z|c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000910 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
