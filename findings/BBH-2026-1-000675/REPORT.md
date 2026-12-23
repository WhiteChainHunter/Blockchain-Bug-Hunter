# [BBH-2026-1-000675] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000675` |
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
| **Plaintext Commitment (`SHA-256`)** | `c190a9ac1ea2c29e56fb6817b520e82e9cc685b2976faf3e45ed0f5b9e0c25b2` |
| **Plaintext Size** | `4044` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000675",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4044,
  "plaintext_sha256": "c190a9ac1ea2c29e56fb6817b520e82e9cc685b2976faf3e45ed0f5b9e0c25b2",
  "salt_hex": "fce98dede875fa631d69c48771b71ddaf9c1f41b54fca54c69cb43a7e06da4c9",
  "nonce_hex": "5b20ccd1903c781de5e331ad",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000675|2027-06-23T00:00:00Z|c190a9ac1ea2c29e56fb6817b520e82e9cc685b2976faf3e45ed0f5b9e0c25b2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000675 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
