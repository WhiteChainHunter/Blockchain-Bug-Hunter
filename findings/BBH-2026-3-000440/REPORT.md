# [BBH-2026-3-000440] S3 Low — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000440` |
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
| **Plaintext Commitment (`SHA-256`)** | `f34e409ea27b047ba762046c2fb235621435599b1f6cc809f5fab3f02e85c2d1` |
| **Plaintext Size** | `4060` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000440",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4060,
  "plaintext_sha256": "f34e409ea27b047ba762046c2fb235621435599b1f6cc809f5fab3f02e85c2d1",
  "salt_hex": "5e80d68255f5fdf8c4c764c83a88b0b286aeb7a05c7527010edd77a5d9798873",
  "nonce_hex": "f48f585b77663590e9949d84",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000440|2027-06-23T00:00:00Z|f34e409ea27b047ba762046c2fb235621435599b1f6cc809f5fab3f02e85c2d1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000440 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
