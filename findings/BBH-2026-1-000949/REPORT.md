# [BBH-2026-1-000949] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000949` |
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
| **Plaintext Commitment (`SHA-256`)** | `dd8f8ac0d44b4fa20996c6e85c6cfb4379a98abb9f740b86c044890b8bc93e60` |
| **Plaintext Size** | `2465` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000949",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2465,
  "plaintext_sha256": "dd8f8ac0d44b4fa20996c6e85c6cfb4379a98abb9f740b86c044890b8bc93e60",
  "salt_hex": "77b446cdd350acd4c7f9ebcd28bd3815818b1ee48af8a8da797ce2a211dc9880",
  "nonce_hex": "dfb864c805c42ccbd6a7845f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000949|2027-01-08T00:00:00Z|dd8f8ac0d44b4fa20996c6e85c6cfb4379a98abb9f740b86c044890b8bc93e60",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000949 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
