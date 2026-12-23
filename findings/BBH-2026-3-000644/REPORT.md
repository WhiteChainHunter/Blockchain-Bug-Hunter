# [BBH-2026-3-000644] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000644` |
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
| **Plaintext Commitment (`SHA-256`)** | `8511587a28ff596ecd3df87498732bc47b178db7c451c0caada31ee24f6e0379` |
| **Plaintext Size** | `1541` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000644",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1541,
  "plaintext_sha256": "8511587a28ff596ecd3df87498732bc47b178db7c451c0caada31ee24f6e0379",
  "salt_hex": "0b5a98e5f83ff9135ad66ede30deae5e71eb56215c7a2109108a1e6e64542204",
  "nonce_hex": "2deaa6297dd812b10c3fa177",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000644|2027-06-23T00:00:00Z|8511587a28ff596ecd3df87498732bc47b178db7c451c0caada31ee24f6e0379",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000644 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
