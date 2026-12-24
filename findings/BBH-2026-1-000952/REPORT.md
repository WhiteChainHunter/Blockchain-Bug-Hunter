# [BBH-2026-1-000952] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000952` |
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
| **Plaintext Commitment (`SHA-256`)** | `8f158346fca256e2a5c3aada2dca2f208173499bb7ca891e7a5da083782bdb10` |
| **Plaintext Size** | `2833` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000952",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2833,
  "plaintext_sha256": "8f158346fca256e2a5c3aada2dca2f208173499bb7ca891e7a5da083782bdb10",
  "salt_hex": "329785dea496b4b9b02972c4604dea6d7c3f617dc594c96ba6494ff74e29f8ef",
  "nonce_hex": "f375d6ecbb3dda008179b7c4",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000952|2027-01-08T00:00:00Z|8f158346fca256e2a5c3aada2dca2f208173499bb7ca891e7a5da083782bdb10",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000952 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
