# [BBH-2026-0-000943] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000943` |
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
| **Plaintext Commitment (`SHA-256`)** | `5b5fda0594908bc1c13a1b0d18740d1b60efba04c04061ddb77ee906c830eabf` |
| **Plaintext Size** | `2394` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000943",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2394,
  "plaintext_sha256": "5b5fda0594908bc1c13a1b0d18740d1b60efba04c04061ddb77ee906c830eabf",
  "salt_hex": "a944c7585bc890704d3c847fe9b662bd0e364a0e7b022dab1eae8bd4b14e2cf8",
  "nonce_hex": "42c326f23a4bba8dffb98555",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000943|2027-01-08T00:00:00Z|5b5fda0594908bc1c13a1b0d18740d1b60efba04c04061ddb77ee906c830eabf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000943 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
