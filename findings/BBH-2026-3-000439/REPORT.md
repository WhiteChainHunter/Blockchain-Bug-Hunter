# [BBH-2026-3-000439] S3 Low — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000439` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nockchain/nockchain](https://github.com/nockchain/nockchain) |
| **Pinned Commit** | `9caa041cc137512645aad20bceb775932839f098` (`master`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-g8wp-jqr7-gh9x](https://github.com/nockchain/nockchain/security/advisories/GHSA-g8wp-jqr7-gh9x)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOCK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ac0b375a6a9e220c679051bc17b1d4f976dc8d5122cbd34aa0798fd4e50eca4c` |
| **Plaintext Size** | `2145` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000439",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2145,
  "plaintext_sha256": "ac0b375a6a9e220c679051bc17b1d4f976dc8d5122cbd34aa0798fd4e50eca4c",
  "salt_hex": "f86f3337f46d18108144a34f54a3ee574c3a7ad8791ce4a069035ba903d19354",
  "nonce_hex": "c1317fa7406601b4cb7789a6",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000439|2027-06-23T00:00:00Z|ac0b375a6a9e220c679051bc17b1d4f976dc8d5122cbd34aa0798fd4e50eca4c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000439 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
