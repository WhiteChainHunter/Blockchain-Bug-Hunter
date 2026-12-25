# [BBH-2026-2-001067] S2 Medium — Sealed (`ETC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `etclabscore/core-geth` (`v1.12.24-unstable (Spiral)`, commit `3d6f5039a5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001067` |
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
| **Plaintext Commitment (`SHA-256`)** | `4ac4404a31301ee863036d3f780ddc8bc0440c3e449f2153b926a390bef83c52` |
| **Plaintext Size** | `4266` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001067",
  "key_id": "ETC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:55Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4266,
  "plaintext_sha256": "4ac4404a31301ee863036d3f780ddc8bc0440c3e449f2153b926a390bef83c52",
  "salt_hex": "3c5ef640bdc59aecc1339510f74aa7444a1f1d68e728c56dc31b3b9d20b1121c",
  "nonce_hex": "97776878ae86d2d18c899086",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001067|2027-01-25T00:00:00Z|4ac4404a31301ee863036d3f780ddc8bc0440c3e449f2153b926a390bef83c52",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001067 --key-hex <256-hex-char-ETC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ETC-2026 --key-hex <256-hex-char-ETC-2026-key> --write
```
