# [BBH-2026-3-000697] S3 Low — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000697` |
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
| **Plaintext Commitment (`SHA-256`)** | `f0441c1681362e4dd98c23e9006be8ea1dad26b86cdd6842694461b7184f1115` |
| **Plaintext Size** | `2976` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000697",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2976,
  "plaintext_sha256": "f0441c1681362e4dd98c23e9006be8ea1dad26b86cdd6842694461b7184f1115",
  "salt_hex": "8e4bf61fc0ca72480b2bf103795c7070b29564ec4864938fd6b300ca38db7d19",
  "nonce_hex": "29876554a9935bef1aad49a0",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000697|2027-06-23T00:00:00Z|f0441c1681362e4dd98c23e9006be8ea1dad26b86cdd6842694461b7184f1115",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000697 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
