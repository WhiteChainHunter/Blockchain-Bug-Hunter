# [BBH-2026-3-001073] S3 Low — Sealed (`DASH-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `dashpay/dash` (`v23.x`, commit `042fd8e5b3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001073` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [dashpay/dash](https://github.com/dashpay/dash) |
| **Pinned Commit** | `042fd8e5b31847ba850fb12407f8db4a170514c8` (`v23.x`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:57Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DASH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `aeebef8f8f86aba21b6c9c9b10abbc8b2cad2963c3841a2b30b3a891838a2c20` |
| **Plaintext Size** | `2011` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001073",
  "key_id": "DASH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8b35ab3dd836f3bdd86d33d2c965d9f3db8abcafc03daa4399ab986524d10f91",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:57Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2011,
  "plaintext_sha256": "aeebef8f8f86aba21b6c9c9b10abbc8b2cad2963c3841a2b30b3a891838a2c20",
  "salt_hex": "a83c6d45f6e587e5a35628981066d9ad45f76c2f8f808d575e265d125c4f458a",
  "nonce_hex": "42c76a3746ee00bc1527c7c8",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001073|2027-01-25T00:00:00Z|aeebef8f8f86aba21b6c9c9b10abbc8b2cad2963c3841a2b30b3a891838a2c20",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001073 --key-hex <256-hex-char-DASH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DASH-2026 --key-hex <256-hex-char-DASH-2026-key> --write
```
