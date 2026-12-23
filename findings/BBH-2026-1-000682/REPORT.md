# [BBH-2026-1-000682] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000682` |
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
| **Plaintext Commitment (`SHA-256`)** | `402a4d12f656122ea7c27245d2563e54f7f73aa8ee684d2d46c2897a7f637424` |
| **Plaintext Size** | `4971` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000682",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4971,
  "plaintext_sha256": "402a4d12f656122ea7c27245d2563e54f7f73aa8ee684d2d46c2897a7f637424",
  "salt_hex": "1530beb807ebee4548a87dc765448d9d5aaed5d309a6db1d91806b148ad3730d",
  "nonce_hex": "eaec6da46ac8a19822725d1f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000682|2027-06-23T00:00:00Z|402a4d12f656122ea7c27245d2563e54f7f73aa8ee684d2d46c2897a7f637424",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000682 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
