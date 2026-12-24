# [BBH-2026-1-000956] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000956` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `347f093c1819120bde61d7b4e31f72e5fc88d0c654cd103b41ac2fb8137e4bc3` |
| **Plaintext Size** | `2383` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000956",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2383,
  "plaintext_sha256": "347f093c1819120bde61d7b4e31f72e5fc88d0c654cd103b41ac2fb8137e4bc3",
  "salt_hex": "55294802ef7d59eba2b5d93e528484e43843ff4b7a18aebdd14f45d739535b50",
  "nonce_hex": "009e83365dbae29be7578860",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000956|2027-01-08T00:00:00Z|347f093c1819120bde61d7b4e31f72e5fc88d0c654cd103b41ac2fb8137e4bc3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000956 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
