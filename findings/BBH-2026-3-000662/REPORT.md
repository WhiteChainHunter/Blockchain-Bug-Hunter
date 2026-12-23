# [BBH-2026-3-000662] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000662` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `439b09b379b0d7eae4c04404d78a17b46ee93899e37abd6241f87303a2b8d2c7` |
| **Plaintext Size** | `1965` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000662",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1965,
  "plaintext_sha256": "439b09b379b0d7eae4c04404d78a17b46ee93899e37abd6241f87303a2b8d2c7",
  "salt_hex": "a9575f13128c6987b97c8e85aac1fbf682ce19dcc9d8b6da19514ccc0c8c5d33",
  "nonce_hex": "27657f06d483cf8c22cb3f7e",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000662|2027-06-23T00:00:00Z|439b09b379b0d7eae4c04404d78a17b46ee93899e37abd6241f87303a2b8d2c7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000662 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
