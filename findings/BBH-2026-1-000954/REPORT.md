# [BBH-2026-1-000954] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000954` |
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
| **Plaintext Commitment (`SHA-256`)** | `5b1e1d6847fecd9ba59bba6acfc361ddb0993acca6e602609ef7394e470c2885` |
| **Plaintext Size** | `2188` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000954",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2188,
  "plaintext_sha256": "5b1e1d6847fecd9ba59bba6acfc361ddb0993acca6e602609ef7394e470c2885",
  "salt_hex": "b6c2f336b85c87cf7fc3ff5f68f686003c47ecf03ea352d03041b468268b1c33",
  "nonce_hex": "f2deedd37766041198322e55",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000954|2027-01-08T00:00:00Z|5b1e1d6847fecd9ba59bba6acfc361ddb0993acca6e602609ef7394e470c2885",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000954 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
