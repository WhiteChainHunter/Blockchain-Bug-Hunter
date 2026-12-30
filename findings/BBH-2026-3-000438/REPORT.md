# [BBH-2026-3-000438] S3 Low — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000438` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `e49649a8f58682a6673362ec52806febe448227a763a291149a0fba625f105f4` |
| **Plaintext Size** | `3610` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000438",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3610,
  "plaintext_sha256": "e49649a8f58682a6673362ec52806febe448227a763a291149a0fba625f105f4",
  "salt_hex": "855ecfd6e27f68201dad87558aa67cc1c856cfdcbf7027ac502f03106ead936e",
  "nonce_hex": "619520461915559e8b92b590",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000438|2027-06-23T00:00:00Z|e49649a8f58682a6673362ec52806febe448227a763a291149a0fba625f105f4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000438 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
