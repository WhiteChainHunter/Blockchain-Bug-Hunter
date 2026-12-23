# [BBH-2026-1-000674] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000674` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `cb3180fd4d9c7b946196e8de97779300abc2c6412dc4b4ceed977d7011f496a1` |
| **Plaintext Size** | `5279` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000674",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5279,
  "plaintext_sha256": "cb3180fd4d9c7b946196e8de97779300abc2c6412dc4b4ceed977d7011f496a1",
  "salt_hex": "70fedf42d8523b9ab6b080b7f8dcb14af5144962c0d78f3a94e1372858146507",
  "nonce_hex": "5b4fb7e732bade40ed007de8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000674|2027-06-23T00:00:00Z|cb3180fd4d9c7b946196e8de97779300abc2c6412dc4b4ceed977d7011f496a1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000674 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
