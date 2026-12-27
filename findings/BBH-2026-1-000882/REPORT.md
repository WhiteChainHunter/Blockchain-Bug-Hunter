# [BBH-2026-1-000882] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000882` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` (partial remediation in [`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2a50849e4cc1f82a44a37a22a29ce5c17fd0d8eae7b4663d16c04f8882d7fe65` |
| **Plaintext Size** | `4805` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000882",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4805,
  "plaintext_sha256": "2a50849e4cc1f82a44a37a22a29ce5c17fd0d8eae7b4663d16c04f8882d7fe65",
  "salt_hex": "dd22c483f5f5438444d86d1a42800d2e45a89bac573a62faaba22356b6e07f81",
  "nonce_hex": "eff312eb574a089208019b4a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000882|2027-01-07T00:00:00Z|2a50849e4cc1f82a44a37a22a29ce5c17fd0d8eae7b4663d16c04f8882d7fe65",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000882 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
