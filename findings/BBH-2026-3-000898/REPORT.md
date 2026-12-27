# [BBH-2026-3-000898] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000898` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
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
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1865,
  "plaintext_sha256": "36d3292b82daed0c34b1e68aeef94680d7278d873b98c52d86785f20b94ccdeb",
  "salt_hex": "3239e6328ff07f7738165ff859c5409bfd6784b4069123c4700b26bae9bf5456",
  "nonce_hex": "5807e8cd0bd06f995ce08100",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000898|2027-01-07T00:00:00Z|36d3292b82daed0c34b1e68aeef94680d7278d873b98c52d86785f20b94ccdeb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000898 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
