# [BBH-2026-2-000964] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000964` |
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
| **Plaintext Commitment (`SHA-256`)** | `4168dde18fc69c1ecda34269727bc983b54dd4429189b6233453b2f3e6c1f73c` |
| **Plaintext Size** | `1760` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000964",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1760,
  "plaintext_sha256": "4168dde18fc69c1ecda34269727bc983b54dd4429189b6233453b2f3e6c1f73c",
  "salt_hex": "1a20ca41923bac8bb53a812ec6a9e56f71eef6a2916c95e58bc3e1957aad83fb",
  "nonce_hex": "16bac30958cc3abf009af260",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000964|2027-01-08T00:00:00Z|4168dde18fc69c1ecda34269727bc983b54dd4429189b6233453b2f3e6c1f73c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000964 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
