# [BBH-2026-1-000676] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000676` |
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
| **Plaintext Commitment (`SHA-256`)** | `176457d17961398db4e3db92e58b1a98f7263ea5966c9b3a7552006e9b60c4b1` |
| **Plaintext Size** | `4387` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000676",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4387,
  "plaintext_sha256": "176457d17961398db4e3db92e58b1a98f7263ea5966c9b3a7552006e9b60c4b1",
  "salt_hex": "e81b93edbfc44601979efb18fc8ff5168ad3e5e7da59cdd837dbe47a54362460",
  "nonce_hex": "caa46fa4d43ef49231f36f01",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000676|2027-06-23T00:00:00Z|176457d17961398db4e3db92e58b1a98f7263ea5966c9b3a7552006e9b60c4b1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000676 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
