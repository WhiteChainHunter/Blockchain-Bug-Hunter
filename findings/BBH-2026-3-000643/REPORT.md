# [BBH-2026-3-000643] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000643` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9c58ec7a015fbd84548b78650c3b209423395e3215f0bf0cce35d6a8f0f98609` |
| **Plaintext Size** | `1609` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000643",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1609,
  "plaintext_sha256": "9c58ec7a015fbd84548b78650c3b209423395e3215f0bf0cce35d6a8f0f98609",
  "salt_hex": "1b9775a1f2bc3f07590e90659940459bac127347313003fd35c01f764fbcd4a8",
  "nonce_hex": "aead376013874ff569657030",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000643|2027-06-23T00:00:00Z|9c58ec7a015fbd84548b78650c3b209423395e3215f0bf0cce35d6a8f0f98609",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000643 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
