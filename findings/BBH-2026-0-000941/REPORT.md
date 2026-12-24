# [BBH-2026-0-000941] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000941` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `23806eccd28d233d029f8eb1d88fe2b5306b511506283ff02751effbc2d21726` |
| **Plaintext Size** | `2613` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000941",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2613,
  "plaintext_sha256": "23806eccd28d233d029f8eb1d88fe2b5306b511506283ff02751effbc2d21726",
  "salt_hex": "3a36d0dd714d237066fadb531cd73957880d4d669eed4daa1d5673853f8ed235",
  "nonce_hex": "0a4b9c77f0fda0304179447a",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000941|2027-01-08T00:00:00Z|23806eccd28d233d029f8eb1d88fe2b5306b511506283ff02751effbc2d21726",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000941 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
