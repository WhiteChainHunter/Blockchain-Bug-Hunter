# [BBH-2026-0-000936] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000936` |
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
| **Plaintext Commitment (`SHA-256`)** | `cb814a19d9f3d7575abf329f6b43c80a99675d3fff237875ef3ffaabeafc72e5` |
| **Plaintext Size** | `3385` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000936",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3385,
  "plaintext_sha256": "cb814a19d9f3d7575abf329f6b43c80a99675d3fff237875ef3ffaabeafc72e5",
  "salt_hex": "0e55543bb61e0055743aace7159d1ba590e1690dda219e3ef539f6c84113e4c4",
  "nonce_hex": "bba75fe9ce4c49760b4155c6",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000936|2027-01-08T00:00:00Z|cb814a19d9f3d7575abf329f6b43c80a99675d3fff237875ef3ffaabeafc72e5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000936 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
