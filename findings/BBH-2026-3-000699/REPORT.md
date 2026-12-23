# [BBH-2026-3-000699] S3 Low — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000699` |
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
| **Plaintext Commitment (`SHA-256`)** | `133ca097ab7aadf399ff7d7682d510e9a8fd580f7334aa5a11b1d7569d6e9c52` |
| **Plaintext Size** | `2663` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000699",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2663,
  "plaintext_sha256": "133ca097ab7aadf399ff7d7682d510e9a8fd580f7334aa5a11b1d7569d6e9c52",
  "salt_hex": "6cebd7b279cc48222b6319f815d131189cda66037d2d1c7cc28d9cbac51b0641",
  "nonce_hex": "a1a8f598c1388e88b885cf21",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000699|2027-06-23T00:00:00Z|133ca097ab7aadf399ff7d7682d510e9a8fd580f7334aa5a11b1d7569d6e9c52",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000699 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
