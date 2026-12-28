# [BBH-2026-1-000905] S1 High — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000905` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([PR #99](https://github.com/armaxcoincore/armax-coin/pull/99) · `64510e54`) |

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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2866,
  "plaintext_sha256": "915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3",
  "salt_hex": "ab72f308ee3ef1f6c7a8512847a7d8efb58432305696d67c54ac4575d8640619",
  "nonce_hex": "f611bda3e4278d1a7cae5e89",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000905|2027-01-31T00:00:00Z|915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000905 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
