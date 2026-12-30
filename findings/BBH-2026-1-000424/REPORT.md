# [BBH-2026-1-000424] S1 High — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000424` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nockchain/nockchain](https://github.com/nockchain/nockchain) |
| **Pinned Commit** | `9caa041cc137512645aad20bceb775932839f098` (`master`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOCK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fd5c5dee9afa2cbea9fa61f394933cfbe84f0ceaf4a062ce0a1fa4cd01ff73f0` |
| **Plaintext Size** | `3195` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000424",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3195,
  "plaintext_sha256": "fd5c5dee9afa2cbea9fa61f394933cfbe84f0ceaf4a062ce0a1fa4cd01ff73f0",
  "salt_hex": "f7983869d507382ebba2f82e7032e0fb3b19c4ccdf0a8b4e1b897f693a4ef638",
  "nonce_hex": "64e3f718046487e6096a7ebe",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000424|2027-06-23T00:00:00Z|fd5c5dee9afa2cbea9fa61f394933cfbe84f0ceaf4a062ce0a1fa4cd01ff73f0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000424 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
