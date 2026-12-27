# [BBH-2026-3-000896] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000896` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `28c85a3692a18358dd4ba33d3b415a61b9d9f10ce27b1a988749a9e296ab5d82` |
| **Plaintext Size** | `2228` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000896",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2228,
  "plaintext_sha256": "28c85a3692a18358dd4ba33d3b415a61b9d9f10ce27b1a988749a9e296ab5d82",
  "salt_hex": "24c60459d2cb5905cd0c328208b87289b72f5dce86bbfa9771a41d09dad3942e",
  "nonce_hex": "c2a14659c8cd8aa8ff430da1",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000896|2027-02-28T00:00:00Z|28c85a3692a18358dd4ba33d3b415a61b9d9f10ce27b1a988749a9e296ab5d82",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000896 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
