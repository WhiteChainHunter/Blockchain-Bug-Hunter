# [BBH-2026-3-000900] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000900` |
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
| **Plaintext Commitment (`SHA-256`)** | `2300205523c2c9e97d94db6d798c75b1c787db763cd0ae600da56e1cd2e84d09` |
| **Plaintext Size** | `2705` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000900",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2705,
  "plaintext_sha256": "2300205523c2c9e97d94db6d798c75b1c787db763cd0ae600da56e1cd2e84d09",
  "salt_hex": "5c41584dcf25bcdb303970de679fb3bb0105258621b5dd7a9cd2225ebf2ecab9",
  "nonce_hex": "c3cd6e674cab7309239d7faf",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000900|2027-01-07T00:00:00Z|2300205523c2c9e97d94db6d798c75b1c787db763cd0ae600da56e1cd2e84d09",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000900 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
