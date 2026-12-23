# [BBH-2026-1-000799] S1 High — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000799` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `RIME-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3f4c8fe33cc3166072b2ac056abf61199d4e435e41bcb90db179f880d977f124` |
| **Plaintext Size** | `4263` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000799",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4263,
  "plaintext_sha256": "3f4c8fe33cc3166072b2ac056abf61199d4e435e41bcb90db179f880d977f124",
  "salt_hex": "0d393123863c11ae9d02c70f13cf91c6cc0c052927537c3b0970ce6b713dc334",
  "nonce_hex": "db3cce366cfe0c8ff9c18444",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000799|2027-01-07T00:00:00Z|3f4c8fe33cc3166072b2ac056abf61199d4e435e41bcb90db179f880d977f124",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000799 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
