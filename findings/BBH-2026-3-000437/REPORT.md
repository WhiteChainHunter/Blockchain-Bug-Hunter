# [BBH-2026-3-000437] S3 Low — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000437` |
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
| **Plaintext Commitment (`SHA-256`)** | `cbabb54e621bc73fece109a73db8b2e749ca5be7b469dcf96f2d9675589b0ec4` |
| **Plaintext Size** | `2200` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000437",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2200,
  "plaintext_sha256": "cbabb54e621bc73fece109a73db8b2e749ca5be7b469dcf96f2d9675589b0ec4",
  "salt_hex": "087c27299fd89981862be212946159ae4f3bec6ad7be3b9d8f6e2dac587169f8",
  "nonce_hex": "b02e55aca237b1ea2184b033",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000437|2027-06-23T00:00:00Z|cbabb54e621bc73fece109a73db8b2e749ca5be7b469dcf96f2d9675589b0ec4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000437 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
