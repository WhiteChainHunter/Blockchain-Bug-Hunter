# [BBH-2026-1-000681] S1 High — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000681` |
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
| **Plaintext Commitment (`SHA-256`)** | `3eaa6e751d9f294047ea126fb833076a976437e68be8d75fea6bdc7c7694bd29` |
| **Plaintext Size** | `4539` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000681",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4539,
  "plaintext_sha256": "3eaa6e751d9f294047ea126fb833076a976437e68be8d75fea6bdc7c7694bd29",
  "salt_hex": "c90caf75b354c9bfdb5f74f11911ab6c05e295bcd0d86e40edb4c105ca74d7ba",
  "nonce_hex": "f020b34e3e01b681af5fcdcf",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000681|2027-06-23T00:00:00Z|3eaa6e751d9f294047ea126fb833076a976437e68be8d75fea6bdc7c7694bd29",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000681 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
