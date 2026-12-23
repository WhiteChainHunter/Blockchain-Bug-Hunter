# [BBH-2026-3-000642] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000642` |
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
| **Plaintext Commitment (`SHA-256`)** | `7925b194f66e773c34aa8c450bf8c01666e3a79baf7eaa0f8978d45fde2c5d50` |
| **Plaintext Size** | `1831` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000642",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1831,
  "plaintext_sha256": "7925b194f66e773c34aa8c450bf8c01666e3a79baf7eaa0f8978d45fde2c5d50",
  "salt_hex": "1198fd15f0cfb26ee0f4492f043d3def831d62acb2dc8ef88e07612581c4f123",
  "nonce_hex": "1b9bf66616f333f169b04ef1",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000642|2027-06-23T00:00:00Z|7925b194f66e773c34aa8c450bf8c01666e3a79baf7eaa0f8978d45fde2c5d50",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000642 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
