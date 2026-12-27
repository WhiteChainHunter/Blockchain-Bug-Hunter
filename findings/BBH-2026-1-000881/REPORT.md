# [BBH-2026-1-000881] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000881` |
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
| **Plaintext Commitment (`SHA-256`)** | `9383816b4a82bd573b206ba907ab1e2e4400e0551d549b526ed5c85c3d5e0867` |
| **Plaintext Size** | `5040` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000881",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5040,
  "plaintext_sha256": "9383816b4a82bd573b206ba907ab1e2e4400e0551d549b526ed5c85c3d5e0867",
  "salt_hex": "b41de324557f341236b0d84c2a90f54294e663c220fdbad345e6f52f2b8ae08a",
  "nonce_hex": "17aed294d324833c97066a47",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000881|2027-01-07T00:00:00Z|9383816b4a82bd573b206ba907ab1e2e4400e0551d549b526ed5c85c3d5e0867",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000881 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
