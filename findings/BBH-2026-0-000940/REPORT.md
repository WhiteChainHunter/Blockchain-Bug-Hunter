# [BBH-2026-0-000940] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000940` |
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
| **Plaintext Commitment (`SHA-256`)** | `e2bf2531952692298501d94270d4b76af271f7862ba6d29e9c0dd69a2fef98fa` |
| **Plaintext Size** | `2616` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000940",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2616,
  "plaintext_sha256": "e2bf2531952692298501d94270d4b76af271f7862ba6d29e9c0dd69a2fef98fa",
  "salt_hex": "9fa178c5e88b1715f335821245b25dd83cf455dd032aeadb70e06ad3d42c7493",
  "nonce_hex": "379d016133009728619cef6d",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000940|2027-01-08T00:00:00Z|e2bf2531952692298501d94270d4b76af271f7862ba6d29e9c0dd69a2fef98fa",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000940 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
