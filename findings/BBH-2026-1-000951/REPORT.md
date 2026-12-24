# [BBH-2026-1-000951] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000951` |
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
| **Plaintext Commitment (`SHA-256`)** | `420bc087052a98b2991bcfea5ac08a7ad4c2f39883d845843129d67c29757cff` |
| **Plaintext Size** | `2567` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000951",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2567,
  "plaintext_sha256": "420bc087052a98b2991bcfea5ac08a7ad4c2f39883d845843129d67c29757cff",
  "salt_hex": "59689c6045262fad1017088efe1d8c8117ddb5ac0c796d424f62d80266d9fee0",
  "nonce_hex": "2a7e39f6e5c9536c6e680232",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000951|2027-01-08T00:00:00Z|420bc087052a98b2991bcfea5ac08a7ad4c2f39883d845843129d67c29757cff",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000951 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
