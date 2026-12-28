# [BBH-2026-3-000913] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000913` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([PR #100](https://github.com/armaxcoincore/armax-coin/pull/100) · `b15dc502`) |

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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2700,
  "plaintext_sha256": "0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c",
  "salt_hex": "62aed0c1b996e1a1b0fc7fa2bcaf12787dd91e980be5b5970d121364186ad854",
  "nonce_hex": "ea22c5f899b0a00492f40cde",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000913|2027-01-31T00:00:00Z|0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000913 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
