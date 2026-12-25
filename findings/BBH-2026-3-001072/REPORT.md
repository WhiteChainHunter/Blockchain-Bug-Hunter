# [BBH-2026-3-001072] S3 Low — Sealed (`DASH-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `dashpay/dash` (`v23.x`, commit `042fd8e5b3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001072` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [dashpay/dash](https://github.com/dashpay/dash) |
| **Pinned Commit** | `042fd8e5b31847ba850fb12407f8db4a170514c8` (`v23.x`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:57Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DASH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b12f8a698b00a57473ac63b19e50c56c91148710d47bc6234ad0eb178668304b` |
| **Plaintext Size** | `2610` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001072",
  "key_id": "DASH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:57Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2610,
  "plaintext_sha256": "b12f8a698b00a57473ac63b19e50c56c91148710d47bc6234ad0eb178668304b",
  "salt_hex": "d1aef9198cfefb4c5fbaa6f8781ec2ba8c7f09a6ae58e59b1059fe61f2cc1e48",
  "nonce_hex": "c06aa3697265409f3c2e7c79",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001072|2027-01-25T00:00:00Z|b12f8a698b00a57473ac63b19e50c56c91148710d47bc6234ad0eb178668304b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001072 --key-hex <256-hex-char-DASH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DASH-2026 --key-hex <256-hex-char-DASH-2026-key> --write
```
