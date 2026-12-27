# [BBH-2026-3-000912] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000912` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `wontfix` (intentional compatibility gate) |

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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2328,
  "plaintext_sha256": "4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86",
  "salt_hex": "e38f7ee16f8271860585c370c55abed15c9ed516081790bb01a6b1e21f7ef5a6",
  "nonce_hex": "6e1af0ef44bea030bc319bdc",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000912|2027-01-31T00:00:00Z|4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000912 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
