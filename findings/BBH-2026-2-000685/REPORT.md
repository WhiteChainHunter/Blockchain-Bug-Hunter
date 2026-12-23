# [BBH-2026-2-000685] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000685` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `6df88adf044b9e9aaaec66f4dfecc3f56dc0e0a1cc9fc08b6268690f283dd2fe` |
| **Plaintext Size** | `3775` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000685",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3775,
  "plaintext_sha256": "6df88adf044b9e9aaaec66f4dfecc3f56dc0e0a1cc9fc08b6268690f283dd2fe",
  "salt_hex": "6fafb0b4f3d5c61d3d929cd683cceefceface7c001940b25a463d95e655dd509",
  "nonce_hex": "a750e794addf5577f8b32bbc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000685|2027-06-23T00:00:00Z|6df88adf044b9e9aaaec66f4dfecc3f56dc0e0a1cc9fc08b6268690f283dd2fe",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000685 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
