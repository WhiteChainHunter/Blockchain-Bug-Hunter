# [BBH-2026-2-000961] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000961` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `02d617794b8d238cb9a4aca1bfbd555181daa18a01ae77c66ecd706955ca3029` |
| **Plaintext Size** | `1903` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000961",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1903,
  "plaintext_sha256": "02d617794b8d238cb9a4aca1bfbd555181daa18a01ae77c66ecd706955ca3029",
  "salt_hex": "2509a01938b7df9d8291ee5831afbe0001669822530202514cbd5fe6ac8a8255",
  "nonce_hex": "5b73e01bb6cf3a2edd30d1df",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000961|2027-01-08T00:00:00Z|02d617794b8d238cb9a4aca1bfbd555181daa18a01ae77c66ecd706955ca3029",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000961 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
