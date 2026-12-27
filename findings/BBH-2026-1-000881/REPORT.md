# [BBH-2026-1-000881] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000881` |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 5040,
  "plaintext_sha256": "9383816b4a82bd573b206ba907ab1e2e4400e0551d549b526ed5c85c3d5e0867",
  "salt_hex": "e98e6f97235c7975590dd5a8ffa6ef5f1fa5f542dbbaffbe1d1335476f06f086",
  "nonce_hex": "23dac43c5457a47bad07abc0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000881|2027-02-28T00:00:00Z|9383816b4a82bd573b206ba907ab1e2e4400e0551d549b526ed5c85c3d5e0867",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000881 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
