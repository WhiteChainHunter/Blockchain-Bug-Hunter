# [BBH-2026-1-000953] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000953` |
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
| **Plaintext Commitment (`SHA-256`)** | `3b2b139da9d04ba2e38525c0ebc3a03a9a3a37395fc5b1855fa204e7b0ef49e7` |
| **Plaintext Size** | `1775` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000953",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1775,
  "plaintext_sha256": "3b2b139da9d04ba2e38525c0ebc3a03a9a3a37395fc5b1855fa204e7b0ef49e7",
  "salt_hex": "c56ebbdb59e808857cf81097b8b25740fad72bec28c20a2c1018df77588fafba",
  "nonce_hex": "2fef1745930e2f7029fdc2dc",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000953|2027-01-08T00:00:00Z|3b2b139da9d04ba2e38525c0ebc3a03a9a3a37395fc5b1855fa204e7b0ef49e7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000953 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
