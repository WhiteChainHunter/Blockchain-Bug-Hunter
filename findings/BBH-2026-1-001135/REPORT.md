# [BBH-2026-1-001135] S1 High — Sealed (`BEAM-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `BeamMW/beam` (`master (BeamHashIII / BVM)`, commit `86a60bd5a2`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001135` |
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
| **Plaintext Commitment (`SHA-256`)** | `348c95e492d0b251aed08d59bff2fe9fe93edc9f977051c88a5ac93cf5f91b25` |
| **Plaintext Size** | `2174` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001135",
  "key_id": "BEAM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:26Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2174,
  "plaintext_sha256": "348c95e492d0b251aed08d59bff2fe9fe93edc9f977051c88a5ac93cf5f91b25",
  "salt_hex": "a1ba3ad757a6a1b6da9cbb6b881e56265003be31e3e28e33aeb9eb36d62ce561",
  "nonce_hex": "06c856fd6ccb4dabbfb822b0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001135|2027-01-25T00:00:00Z|348c95e492d0b251aed08d59bff2fe9fe93edc9f977051c88a5ac93cf5f91b25",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001135 --key-hex <256-hex-char-BEAM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```
