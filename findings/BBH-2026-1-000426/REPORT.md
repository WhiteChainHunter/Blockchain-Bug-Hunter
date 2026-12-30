# [BBH-2026-1-000426] S1 High — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000426` |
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
| **Plaintext Commitment (`SHA-256`)** | `60efc9f491fe1014731311529431a1e52c8a1bc5379aba40900d2bb53cce5c96` |
| **Plaintext Size** | `5379` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000426",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5379,
  "plaintext_sha256": "60efc9f491fe1014731311529431a1e52c8a1bc5379aba40900d2bb53cce5c96",
  "salt_hex": "516c2460f5d35bc71b8b85a4dfb3781e77eb6968a584aa1e6be9ee2c083873ca",
  "nonce_hex": "2185c2d6abdd8ebaadc51737",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000426|2027-06-23T00:00:00Z|60efc9f491fe1014731311529431a1e52c8a1bc5379aba40900d2bb53cce5c96",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000426 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
