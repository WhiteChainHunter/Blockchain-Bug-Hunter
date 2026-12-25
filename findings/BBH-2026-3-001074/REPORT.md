# [BBH-2026-3-001074] S3 Low — Sealed (`DASH-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `dashpay/dash` (`v23.x`, commit `042fd8e5b3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001074` |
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
| **Plaintext Commitment (`SHA-256`)** | `081060af4b4070191b613e2c796fd24fc943e3263aa4b5235b888b4af1338f77` |
| **Plaintext Size** | `1917` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001074",
  "key_id": "DASH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:57Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1917,
  "plaintext_sha256": "081060af4b4070191b613e2c796fd24fc943e3263aa4b5235b888b4af1338f77",
  "salt_hex": "7602745befc3760126a56369918c5f4a210adc20d3d13289773eae9e58d3b039",
  "nonce_hex": "45760344385805fe3da17b0c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001074|2027-01-25T00:00:00Z|081060af4b4070191b613e2c796fd24fc943e3263aa4b5235b888b4af1338f77",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001074 --key-hex <256-hex-char-DASH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DASH-2026 --key-hex <256-hex-char-DASH-2026-key> --write
```
