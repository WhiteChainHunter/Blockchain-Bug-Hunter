# [BBH-2026-1-000420] S1 High — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000420` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `0fdcee7a0759d626a19a3151b7e5a6d82f7c512fba21c8f18e65d4a3fa952e7f` |
| **Plaintext Size** | `3381` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000420",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3381,
  "plaintext_sha256": "0fdcee7a0759d626a19a3151b7e5a6d82f7c512fba21c8f18e65d4a3fa952e7f",
  "salt_hex": "d61f601390e12a017402d3e83b1e64c7a2bc0cee8e4e963e45100f122cc21faf",
  "nonce_hex": "9f29c1af14b587f68de59dc5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000420|2027-06-23T00:00:00Z|0fdcee7a0759d626a19a3151b7e5a6d82f7c512fba21c8f18e65d4a3fa952e7f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000420 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
