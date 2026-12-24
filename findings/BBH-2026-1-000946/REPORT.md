# [BBH-2026-1-000946] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000946` |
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
| **Plaintext Commitment (`SHA-256`)** | `2b3cc65554b141d0f26842fe5a82e65b087bc1bfc944b9bcb7d67d3cc6d8632a` |
| **Plaintext Size** | `2111` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000946",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2111,
  "plaintext_sha256": "2b3cc65554b141d0f26842fe5a82e65b087bc1bfc944b9bcb7d67d3cc6d8632a",
  "salt_hex": "4747c53e63fee7ccfc08316084087c275790235e42be2aaffb7f5a8b976832ff",
  "nonce_hex": "d8a274435a3882ef4e276f06",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000946|2027-01-08T00:00:00Z|2b3cc65554b141d0f26842fe5a82e65b087bc1bfc944b9bcb7d67d3cc6d8632a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000946 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
