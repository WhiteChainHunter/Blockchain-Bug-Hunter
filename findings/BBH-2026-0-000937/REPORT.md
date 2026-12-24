# [BBH-2026-0-000937] S0 Critical — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000937` |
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
| **Plaintext Commitment (`SHA-256`)** | `bad435f2cb11ca97ad027b828b06f102cfb4d0bcf2a713f6c988de293fce5ee5` |
| **Plaintext Size** | `2566` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000937",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2566,
  "plaintext_sha256": "bad435f2cb11ca97ad027b828b06f102cfb4d0bcf2a713f6c988de293fce5ee5",
  "salt_hex": "8e5cabdde906c0c56f8fd8ecc0d473ad0d595a23be3f126c9137f3bf063f6440",
  "nonce_hex": "f6ac6f4b376039c2d78f67aa",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000937|2027-01-08T00:00:00Z|bad435f2cb11ca97ad027b828b06f102cfb4d0bcf2a713f6c988de293fce5ee5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000937 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
