# [BBH-2026-2-000429] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000429` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `7c534d5d25d5f841dbb1bad3e7eb35ecf94ee82a07e50aba4c87f86de7935e6d` |
| **Plaintext Size** | `3930` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000429",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3930,
  "plaintext_sha256": "7c534d5d25d5f841dbb1bad3e7eb35ecf94ee82a07e50aba4c87f86de7935e6d",
  "salt_hex": "72e61b278046287446d36489509f04375d9b0db02da3a0e4bff72e1860be4637",
  "nonce_hex": "6855793b30b1836ee0bc399a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000429|2027-06-23T00:00:00Z|7c534d5d25d5f841dbb1bad3e7eb35ecf94ee82a07e50aba4c87f86de7935e6d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000429 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
