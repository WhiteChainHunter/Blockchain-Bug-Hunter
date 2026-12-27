# [BBH-2026-3-000900] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000900` |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2705,
  "plaintext_sha256": "2300205523c2c9e97d94db6d798c75b1c787db763cd0ae600da56e1cd2e84d09",
  "salt_hex": "92d16a19247e7c8ee6f58955cd64febc9b58c5183bd57ca46f3d628f9b2968a3",
  "nonce_hex": "9efb58564d90fbe72e1fa046",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000900|2027-02-28T00:00:00Z|2300205523c2c9e97d94db6d798c75b1c787db763cd0ae600da56e1cd2e84d09",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000900 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
