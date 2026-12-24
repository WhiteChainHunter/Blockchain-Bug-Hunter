# [BBH-2026-0-000944] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000944` |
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
| **Plaintext Commitment (`SHA-256`)** | `34803cd2f8d394fd3681f7d5c9c3bdbffbfb014b0e96ef97a2ac1afae2a13883` |
| **Plaintext Size** | `2281` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000944",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2281,
  "plaintext_sha256": "34803cd2f8d394fd3681f7d5c9c3bdbffbfb014b0e96ef97a2ac1afae2a13883",
  "salt_hex": "11e20f482293256fbd394bfda61585a0c872acbf38edd9e2aa8c5dc7db2b7438",
  "nonce_hex": "691c25615285825c33ec8be4",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000944|2027-01-08T00:00:00Z|34803cd2f8d394fd3681f7d5c9c3bdbffbfb014b0e96ef97a2ac1afae2a13883",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000944 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
