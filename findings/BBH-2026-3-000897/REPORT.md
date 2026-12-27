# [BBH-2026-3-000897] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000897` |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2121,
  "plaintext_sha256": "9b840401605bd493ac3983cc394e197c05c2ad5d8b0b1aa45bc662e157934c2d",
  "salt_hex": "e2b102696f5387bb8fa293bea27278b9df92627e7376cff1ff80b5837ad48cb1",
  "nonce_hex": "1e3bf593a4683384c1cfad93",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000897|2027-02-28T00:00:00Z|9b840401605bd493ac3983cc394e197c05c2ad5d8b0b1aa45bc662e157934c2d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000897 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
