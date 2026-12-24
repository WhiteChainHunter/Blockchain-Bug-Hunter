# [BBH-2026-2-000958] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000958` |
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
| **Plaintext Commitment (`SHA-256`)** | `feab924ff2f7ecb8cb83a082ac0b5f6af07a40a99fa9eb01a0c9d92723b0d2c2` |
| **Plaintext Size** | `1980` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000958",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1980,
  "plaintext_sha256": "feab924ff2f7ecb8cb83a082ac0b5f6af07a40a99fa9eb01a0c9d92723b0d2c2",
  "salt_hex": "efc075d4016324240e269ca39fad48787b7600fa3029b46d7938906354d7000c",
  "nonce_hex": "0057382d944774a426145247",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000958|2027-01-08T00:00:00Z|feab924ff2f7ecb8cb83a082ac0b5f6af07a40a99fa9eb01a0c9d92723b0d2c2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000958 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
