# [BBH-2026-1-000948] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000948` |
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
| **Plaintext Commitment (`SHA-256`)** | `f368f5d32307b9b9c0ed3500aa6b174c3b3c09c2a1c7e66165659037c16ff2f4` |
| **Plaintext Size** | `2643` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000948",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2643,
  "plaintext_sha256": "f368f5d32307b9b9c0ed3500aa6b174c3b3c09c2a1c7e66165659037c16ff2f4",
  "salt_hex": "2d3625aa95ba681875d2f103cd02e438f8d9257f2384dcc84c8b0a2fcc7f98a2",
  "nonce_hex": "c978bf85293713b097d1ea04",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000948|2027-01-08T00:00:00Z|f368f5d32307b9b9c0ed3500aa6b174c3b3c09c2a1c7e66165659037c16ff2f4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000948 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
