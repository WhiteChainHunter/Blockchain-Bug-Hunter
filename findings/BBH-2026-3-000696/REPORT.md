# [BBH-2026-3-000696] S3 Low — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000696` |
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
| **Plaintext Commitment (`SHA-256`)** | `2269416807d4849fd2b552a76238d10bc69f73a3412b1df6ab4eabbec8274ed6` |
| **Plaintext Size** | `2289` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000696",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2289,
  "plaintext_sha256": "2269416807d4849fd2b552a76238d10bc69f73a3412b1df6ab4eabbec8274ed6",
  "salt_hex": "76bbe6edb7e86d39f27a2baeb4ef4c151f9a446c19a79afc293ed538483e3160",
  "nonce_hex": "bd9eaebe92b8eb32edfb2151",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000696|2027-06-23T00:00:00Z|2269416807d4849fd2b552a76238d10bc69f73a3412b1df6ab4eabbec8274ed6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000696 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
