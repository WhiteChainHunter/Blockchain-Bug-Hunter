# [BBH-2026-2-000888] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000888` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `902dfaf4c130883a0f03aee0c62234bfa120f592f77a83fdaed16ff352cd5fef` |
| **Plaintext Size** | `2298` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000888",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2298,
  "plaintext_sha256": "902dfaf4c130883a0f03aee0c62234bfa120f592f77a83fdaed16ff352cd5fef",
  "salt_hex": "12997d1ea449a8e23ca67a7b9aa2c5fa8b9fd31c484097b5b253814b11eef5d6",
  "nonce_hex": "4bd1d6b7d4cdb6c557586f02",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000888|2027-01-07T00:00:00Z|902dfaf4c130883a0f03aee0c62234bfa120f592f77a83fdaed16ff352cd5fef",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000888 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
