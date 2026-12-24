# [BBH-2026-3-000965] S3 Low — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000965` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) |
| **Pinned Commit** | `089f4030e11bc1b44fa3f09066f49ced2d7828df` (`public/v1.2.7rc1`) |
| **Embargo Window** | 15 days (Sealed `2026-12-24T03:39:51Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | Coordinated private disclosure (channel request pending) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `09a718ef9e5c87260c16ce7e62af658717a491e2005598757b2398fa9a5bed42` |
| **Plaintext Size** | `3178` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000965",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3178,
  "plaintext_sha256": "09a718ef9e5c87260c16ce7e62af658717a491e2005598757b2398fa9a5bed42",
  "salt_hex": "f9eb3c67b56705dd637d0d99ffb908c74baa365060347463a1a81d2fcd4fa699",
  "nonce_hex": "810d7e0699911ddec59f4cad",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000965|2027-01-08T00:00:00Z|09a718ef9e5c87260c16ce7e62af658717a491e2005598757b2398fa9a5bed42",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000965 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
