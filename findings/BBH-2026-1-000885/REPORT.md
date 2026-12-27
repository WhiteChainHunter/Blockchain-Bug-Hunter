# [BBH-2026-1-000885] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000885` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `0d56b1784d54da6cb45c74d08776f0bbaac2874a8968a4de32e3cec77d534bcb` |
| **Plaintext Size** | `4262` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000885",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 4262,
  "plaintext_sha256": "0d56b1784d54da6cb45c74d08776f0bbaac2874a8968a4de32e3cec77d534bcb",
  "salt_hex": "c64c0a97ca676d9e4542add39f60af6fe2b256ba68cfdd44daa76a33ba7b241c",
  "nonce_hex": "a9b4a32d05105308cb2717c8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000885|2027-02-28T00:00:00Z|0d56b1784d54da6cb45c74d08776f0bbaac2874a8968a4de32e3cec77d534bcb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000885 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
