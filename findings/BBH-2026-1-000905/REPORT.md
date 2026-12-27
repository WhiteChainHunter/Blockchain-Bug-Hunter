# [BBH-2026-1-000905] S1 High — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000905` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3` |
| **Plaintext Size** | `2866` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000905",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2866,
  "plaintext_sha256": "915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3",
  "salt_hex": "34877bc1d247e5f35348a229c9260ed6b50c6cf86bdf7c0a068b5ef6aceff0c7",
  "nonce_hex": "56331f4b8d59d8bbf7850d4b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000905|2027-01-11T00:00:00Z|915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000905 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
