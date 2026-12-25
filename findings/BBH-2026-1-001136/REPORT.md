# [BBH-2026-1-001136] S1 High — Sealed (`BEAM-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `BeamMW/beam` (`master (BeamHashIII / BVM)`, commit `86a60bd5a2`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001136` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [BeamMW/beam](https://github.com/BeamMW/beam) |
| **Pinned Commit** | `86a60bd5a2d388e28b00379dc98e68994d78961c` (`master (BeamHashIII / BVM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:26Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BEAM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c3f8f11dc225471d3f0e07ad97e41120f4cec2b049c63e31568c6fae9f4de971` |
| **Plaintext Size** | `2441` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001136",
  "key_id": "BEAM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:26Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2441,
  "plaintext_sha256": "c3f8f11dc225471d3f0e07ad97e41120f4cec2b049c63e31568c6fae9f4de971",
  "salt_hex": "f670dc2926d89ee58cd270371df7591f39cee0c970acc9a6dfa8403c8120d50a",
  "nonce_hex": "33ea753e338fda83b5893628",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001136|2027-01-25T00:00:00Z|c3f8f11dc225471d3f0e07ad97e41120f4cec2b049c63e31568c6fae9f4de971",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001136 --key-hex <256-hex-char-BEAM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```
