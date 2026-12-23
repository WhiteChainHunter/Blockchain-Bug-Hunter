# [BBH-2026-3-000927] S3 Low — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000927` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Quantus-Network/chain](https://github.com/Quantus-Network/chain) |
| **Pinned Commit** | `2415b81dff11033dbdaeef1a37e7a572cb58282c` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-23T17:04:58Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9e5d07a1e2911c51e2425c272e01078233d1ecb65cbc584e7fe2b1f86b560f8e` |
| **Plaintext Size** | `4178` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000927",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4178,
  "plaintext_sha256": "9e5d07a1e2911c51e2425c272e01078233d1ecb65cbc584e7fe2b1f86b560f8e",
  "salt_hex": "01f9bfb2fd9192df8fed1e7a363f5eb61c58d11198f21b17ed956b22c73cce64",
  "nonce_hex": "d4bd09a4e037bda01c958f54",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000927|2027-01-24T00:00:00Z|9e5d07a1e2911c51e2425c272e01078233d1ecb65cbc584e7fe2b1f86b560f8e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000927 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```
