# [BBH-2026-1-000947] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000947` |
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
| **Plaintext Commitment (`SHA-256`)** | `1cbadd73c585e61770d40529b7c87252d5adeaa922145c83085caa6cde9d633b` |
| **Plaintext Size** | `2788` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000947",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2788,
  "plaintext_sha256": "1cbadd73c585e61770d40529b7c87252d5adeaa922145c83085caa6cde9d633b",
  "salt_hex": "ce86425cd761aae2a820e63486f94228e588b50adacc06a6c08824271280875c",
  "nonce_hex": "197f51fba36326d74826c43e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000947|2027-01-08T00:00:00Z|1cbadd73c585e61770d40529b7c87252d5adeaa922145c83085caa6cde9d633b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000947 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
