# [BBH-2026-2-000694] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000694` |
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
| **Plaintext Commitment (`SHA-256`)** | `8fa3844808e9eccac6fc8fb182eadd6e78ff1a14a6fc5762ab1d71366af670b2` |
| **Plaintext Size** | `4483` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000694",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4483,
  "plaintext_sha256": "8fa3844808e9eccac6fc8fb182eadd6e78ff1a14a6fc5762ab1d71366af670b2",
  "salt_hex": "5f5d8b05bffeafc282ced60b35c0d652d49a22bd4f34b164234c48eae5e2be72",
  "nonce_hex": "b5eb3f79aac2b4a817c6f862",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000694|2027-06-23T00:00:00Z|8fa3844808e9eccac6fc8fb182eadd6e78ff1a14a6fc5762ab1d71366af670b2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000694 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
