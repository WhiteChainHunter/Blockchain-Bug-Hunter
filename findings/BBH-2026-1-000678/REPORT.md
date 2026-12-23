# [BBH-2026-1-000678] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000678` |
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
| **Plaintext Commitment (`SHA-256`)** | `1e44b3b4600fe1b626f09302081f6be21c4c82748f872c976075c2eeb1f1dc2c` |
| **Plaintext Size** | `3799` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000678",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3799,
  "plaintext_sha256": "1e44b3b4600fe1b626f09302081f6be21c4c82748f872c976075c2eeb1f1dc2c",
  "salt_hex": "63195e891a6cdf1558c04ef8e7dd84f0565b05b90fcecc146b733e48e68b818b",
  "nonce_hex": "60308d5997657fd1a806f11a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000678|2027-06-23T00:00:00Z|1e44b3b4600fe1b626f09302081f6be21c4c82748f872c976075c2eeb1f1dc2c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000678 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
