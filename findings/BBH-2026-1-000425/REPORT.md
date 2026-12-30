# [BBH-2026-1-000425] S1 High — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000425` |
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
| **Plaintext Commitment (`SHA-256`)** | `5ec947e5a8e64de2ba59dab50fbf893f134edffbc3d72f858935243ac4dff8df` |
| **Plaintext Size** | `4642` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000425",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4642,
  "plaintext_sha256": "5ec947e5a8e64de2ba59dab50fbf893f134edffbc3d72f858935243ac4dff8df",
  "salt_hex": "94d079ab66b7e30a97173ba017d2258dc1b6825ab633b77600a164c0514d913d",
  "nonce_hex": "bed696871dd5b2b5f832c05d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000425|2027-06-23T00:00:00Z|5ec947e5a8e64de2ba59dab50fbf893f134edffbc3d72f858935243ac4dff8df",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000425 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
