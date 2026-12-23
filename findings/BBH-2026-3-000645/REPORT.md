# [BBH-2026-3-000645] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000645` |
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
| **Plaintext Commitment (`SHA-256`)** | `925224d4a8edec8e79a774a2b50f53e89346eacac19794a3aa4e21fee35b87ae` |
| **Plaintext Size** | `1580` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000645",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1580,
  "plaintext_sha256": "925224d4a8edec8e79a774a2b50f53e89346eacac19794a3aa4e21fee35b87ae",
  "salt_hex": "9a4d1bdc3cdcfd8da6c2ff9fd567b308d7a282053a2be52a6ea6f79c4cdb56d4",
  "nonce_hex": "290b1639cca242c0eb5aa29d",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000645|2027-06-23T00:00:00Z|925224d4a8edec8e79a774a2b50f53e89346eacac19794a3aa4e21fee35b87ae",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000645 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
