# [BBH-2026-1-000955] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000955` |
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
| **Plaintext Commitment (`SHA-256`)** | `8568d7892d797ed4dcc81dc2c0540bff27b056c5b54ca49e0ca0ac937f9dd541` |
| **Plaintext Size** | `2144` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000955",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2144,
  "plaintext_sha256": "8568d7892d797ed4dcc81dc2c0540bff27b056c5b54ca49e0ca0ac937f9dd541",
  "salt_hex": "49f85494acf6282843317d939aded434b0ce271d6cf02408eae2b3cd8b7b4ea9",
  "nonce_hex": "99c774110a4d89a0e8d33b88",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000955|2027-01-08T00:00:00Z|8568d7892d797ed4dcc81dc2c0540bff27b056c5b54ca49e0ca0ac937f9dd541",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000955 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
