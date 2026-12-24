# [BBH-2026-0-000939] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000939` |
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
| **Plaintext Commitment (`SHA-256`)** | `a3d93508ecc5154babd87ff1865a1e226289fb8c6aedb5f323fc126b787a3976` |
| **Plaintext Size** | `2402` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000939",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2402,
  "plaintext_sha256": "a3d93508ecc5154babd87ff1865a1e226289fb8c6aedb5f323fc126b787a3976",
  "salt_hex": "db9e5c4969aed79d2ae692a5a4454d71145befeb82f04be033132039da1ed9dc",
  "nonce_hex": "0c8fac93e4e81d2b0a650760",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000939|2027-01-08T00:00:00Z|a3d93508ecc5154babd87ff1865a1e226289fb8c6aedb5f323fc126b787a3976",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000939 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
