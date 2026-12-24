# [BBH-2026-1-000945] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000945` |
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
| **Plaintext Commitment (`SHA-256`)** | `ba1becac93931ac68c1a22fcc6bfa3764f3ace277bcbe0325e46842c41b38b42` |
| **Plaintext Size** | `2432` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000945",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2432,
  "plaintext_sha256": "ba1becac93931ac68c1a22fcc6bfa3764f3ace277bcbe0325e46842c41b38b42",
  "salt_hex": "8ec80a290fe714105355d94f5fe13d5d60fb0934f8671caa8f7e5e296ee7aed3",
  "nonce_hex": "50f950149c60afed57fd7588",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000945|2027-01-08T00:00:00Z|ba1becac93931ac68c1a22fcc6bfa3764f3ace277bcbe0325e46842c41b38b42",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000945 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
