# [BBH-2026-0-001132] S0 Critical — Sealed (`BEAM-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `BeamMW/beam` (`master (BeamHashIII / BVM)`, commit `86a60bd5a2`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001132` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `3aff4a7f73d9c1c90f283558fbf057ce698ff90be8e970b499e207bbcdfcfcbe` |
| **Plaintext Size** | `4872` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001132",
  "key_id": "BEAM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:26Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4872,
  "plaintext_sha256": "3aff4a7f73d9c1c90f283558fbf057ce698ff90be8e970b499e207bbcdfcfcbe",
  "salt_hex": "5e4b4ae392f045275b612f76fa771dd4067f6bcb140d7cc335bf3bc0c66413c7",
  "nonce_hex": "8ae7c472644662b736e68eae",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001132|2027-01-25T00:00:00Z|3aff4a7f73d9c1c90f283558fbf057ce698ff90be8e970b499e207bbcdfcfcbe",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001132 --key-hex <256-hex-char-BEAM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```
