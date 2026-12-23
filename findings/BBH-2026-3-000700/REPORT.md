# [BBH-2026-3-000700] S3 Low — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000700` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e9a8f7091b9384a47a81e4555c2c279935433d86494a39488a3da63720acee5e` |
| **Plaintext Size** | `3378` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000700",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3378,
  "plaintext_sha256": "e9a8f7091b9384a47a81e4555c2c279935433d86494a39488a3da63720acee5e",
  "salt_hex": "a29ad361528073eb1ae40b17e73e606a3eafce7ecd7f60076841ee60d3549359",
  "nonce_hex": "3ea579cb4923ea46c3bcb24a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000700|2027-06-23T00:00:00Z|e9a8f7091b9384a47a81e4555c2c279935433d86494a39488a3da63720acee5e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000700 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
