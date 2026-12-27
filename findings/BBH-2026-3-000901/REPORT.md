# [BBH-2026-3-000901] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000901` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b15eac6e9261f43874cce5556d300134cb947bb9a8d9cfb5e409fbeb9efa48e6` |
| **Plaintext Size** | `2613` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000901",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2613,
  "plaintext_sha256": "b15eac6e9261f43874cce5556d300134cb947bb9a8d9cfb5e409fbeb9efa48e6",
  "salt_hex": "2823142dbdbcecc0a801bbe041c968056231290e04e56944c1d1dd26a2725367",
  "nonce_hex": "bfb47ff2ec41d9f0176fcd55",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000901|2027-02-28T00:00:00Z|b15eac6e9261f43874cce5556d300134cb947bb9a8d9cfb5e409fbeb9efa48e6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000901 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
