# [BBH-2026-2-000963] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000963` |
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
| **Plaintext Commitment (`SHA-256`)** | `2b3b9a9db3108a380c237aa1f0196bbc8a03fe694376bb88f963588fa7da3014` |
| **Plaintext Size** | `2878` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000963",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2878,
  "plaintext_sha256": "2b3b9a9db3108a380c237aa1f0196bbc8a03fe694376bb88f963588fa7da3014",
  "salt_hex": "6079c7948e1fdf39ec1343c3dd2065184f6b7971cd90cb9b09215563605e9b2a",
  "nonce_hex": "d7c17e48a4a0058d01adafdc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000963|2027-01-08T00:00:00Z|2b3b9a9db3108a380c237aa1f0196bbc8a03fe694376bb88f963588fa7da3014",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000963 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
