# [BBH-2026-3-000441] S3 Low — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000441` |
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
| **Plaintext Commitment (`SHA-256`)** | `aa9f4e22385dac1182acc4b5bd5742cf47605af150ab8252540b2fe2d9b07510` |
| **Plaintext Size** | `4505` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000441",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4505,
  "plaintext_sha256": "aa9f4e22385dac1182acc4b5bd5742cf47605af150ab8252540b2fe2d9b07510",
  "salt_hex": "c8a07f46f0cc06ffeabfaddc05eb64e9ea54ac6fbe24b7ce59eb748caae91ed2",
  "nonce_hex": "24c5be04d317236c8d42f8ee",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000441|2027-06-23T00:00:00Z|aa9f4e22385dac1182acc4b5bd5742cf47605af150ab8252540b2fe2d9b07510",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000441 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
