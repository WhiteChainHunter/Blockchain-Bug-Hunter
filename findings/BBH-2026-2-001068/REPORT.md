# [BBH-2026-2-001068] S2 Medium — Sealed (`ETC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `etclabscore/core-geth` (`v1.12.24-unstable (Spiral)`, commit `3d6f5039a5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001068` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [etclabscore/core-geth](https://github.com/etclabscore/core-geth) |
| **Pinned Commit** | `3d6f5039a58c6176d91ffff0c93f6d19a18752ec` (`v1.12.24-unstable (Spiral)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:55Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ETC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `cee25821b5d2cfa90d73f0f986c42d4a21cf20d9e13b3292eb2e393b225bf705` |
| **Plaintext Size** | `3681` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001068",
  "key_id": "ETC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:55Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3681,
  "plaintext_sha256": "cee25821b5d2cfa90d73f0f986c42d4a21cf20d9e13b3292eb2e393b225bf705",
  "salt_hex": "1b66b555baad335a8eeb9a3eb0ab4c5784b5b19f16e6e5b05a9d033db270cc7c",
  "nonce_hex": "f1a028cf2322f5dd83843c9a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001068|2027-01-25T00:00:00Z|cee25821b5d2cfa90d73f0f986c42d4a21cf20d9e13b3292eb2e393b225bf705",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001068 --key-hex <256-hex-char-ETC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ETC-2026 --key-hex <256-hex-char-ETC-2026-key> --write
```
