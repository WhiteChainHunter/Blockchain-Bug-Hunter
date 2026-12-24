# [BBH-2026-2-000962] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000962` |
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
| **Plaintext Commitment (`SHA-256`)** | `32e0f27d0ee739f90b5bf49d5324133821124ffce1f3ce197d4231ee554a9c45` |
| **Plaintext Size** | `1839` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000962",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1839,
  "plaintext_sha256": "32e0f27d0ee739f90b5bf49d5324133821124ffce1f3ce197d4231ee554a9c45",
  "salt_hex": "e36a6abdda574ed5045a14a6566c300e88d59f2429364ec2af61c3308c3e7ff8",
  "nonce_hex": "a670b2d72e43e8fc9c04faf4",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000962|2027-01-08T00:00:00Z|32e0f27d0ee739f90b5bf49d5324133821124ffce1f3ce197d4231ee554a9c45",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000962 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
