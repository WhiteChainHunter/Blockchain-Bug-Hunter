# [BBH-2026-1-000677] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000677` |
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
| **Plaintext Commitment (`SHA-256`)** | `c39225781d03bc593c0edd2fe5c2e778942854b3894c88fa2aa46e80814935d1` |
| **Plaintext Size** | `4002` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000677",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4002,
  "plaintext_sha256": "c39225781d03bc593c0edd2fe5c2e778942854b3894c88fa2aa46e80814935d1",
  "salt_hex": "7d0b85a5ff65b8c6c1310a7447e36b695c6945448c93c3bf14f2cc3cd3a6ec75",
  "nonce_hex": "de5b777ec77825228fd17da6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000677|2027-06-23T00:00:00Z|c39225781d03bc593c0edd2fe5c2e778942854b3894c88fa2aa46e80814935d1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000677 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
