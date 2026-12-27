# [BBH-2026-1-000884] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000884` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `3527c19fab14525b2c02a421c81fc8add43ca28bf471489f8b54fa6ad2057000` |
| **Plaintext Size** | `4541` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000884",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4541,
  "plaintext_sha256": "3527c19fab14525b2c02a421c81fc8add43ca28bf471489f8b54fa6ad2057000",
  "salt_hex": "19445637588843494f5052a6fd84b33e081954b720061d1d4dd9ff0a8b7d7d32",
  "nonce_hex": "0aea72a30baa80813aeaba87",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000884|2027-01-07T00:00:00Z|3527c19fab14525b2c02a421c81fc8add43ca28bf471489f8b54fa6ad2057000",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000884 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
