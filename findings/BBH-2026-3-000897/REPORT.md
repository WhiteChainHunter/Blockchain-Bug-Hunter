# [BBH-2026-3-000897] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000897` |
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
| **Plaintext Commitment (`SHA-256`)** | `9b840401605bd493ac3983cc394e197c05c2ad5d8b0b1aa45bc662e157934c2d` |
| **Plaintext Size** | `2121` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000897",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2121,
  "plaintext_sha256": "9b840401605bd493ac3983cc394e197c05c2ad5d8b0b1aa45bc662e157934c2d",
  "salt_hex": "9a572a98a7e970da674e4906893541e2f473dbab2b5c21342bb5e63a29956e3d",
  "nonce_hex": "b66264961e6b00612df384ac",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000897|2027-01-07T00:00:00Z|9b840401605bd493ac3983cc394e197c05c2ad5d8b0b1aa45bc662e157934c2d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000897 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
