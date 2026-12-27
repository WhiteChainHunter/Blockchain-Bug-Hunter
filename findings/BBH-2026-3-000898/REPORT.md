# [BBH-2026-3-000898] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000898` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `36d3292b82daed0c34b1e68aeef94680d7278d873b98c52d86785f20b94ccdeb` |
| **Plaintext Size** | `1865` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000898",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 1865,
  "plaintext_sha256": "36d3292b82daed0c34b1e68aeef94680d7278d873b98c52d86785f20b94ccdeb",
  "salt_hex": "c7f20e73b033ee443aaba79397c6487828c9e3bb8e20b6aab9a9f82fbcdbd4e8",
  "nonce_hex": "81db9e08ed0aa017d8d7a34d",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000898|2027-02-28T00:00:00Z|36d3292b82daed0c34b1e68aeef94680d7278d873b98c52d86785f20b94ccdeb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000898 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
