# [BBH-2026-2-001069] S2 Medium — Sealed (`ETC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `etclabscore/core-geth` (`v1.12.24-unstable (Spiral)`, commit `3d6f5039a5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001069` |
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
| **Plaintext Commitment (`SHA-256`)** | `1a16305b1def33fa0fd4c77bfef750cd5ab9e55f12be4b37df0c52fd1e8322e3` |
| **Plaintext Size** | `2811` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001069",
  "key_id": "ETC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:55Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2811,
  "plaintext_sha256": "1a16305b1def33fa0fd4c77bfef750cd5ab9e55f12be4b37df0c52fd1e8322e3",
  "salt_hex": "ebf71fa26c62957ddbad09eef29ec93708a70bc0d9d58a006be8e75a04826c84",
  "nonce_hex": "147fe609c26538e695265cf0",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001069|2027-01-25T00:00:00Z|1a16305b1def33fa0fd4c77bfef750cd5ab9e55f12be4b37df0c52fd1e8322e3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001069 --key-hex <256-hex-char-ETC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ETC-2026 --key-hex <256-hex-char-ETC-2026-key> --write
```
