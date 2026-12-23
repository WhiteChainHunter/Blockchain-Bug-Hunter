# [BBH-2026-0-000729] S0 Critical — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000729` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `18d75a93dfe5daee918d1445b63c9d74418ee3266ab73073e8e0c932b7c895f7` |
| **Plaintext Size** | `2781` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000729",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2781,
  "plaintext_sha256": "18d75a93dfe5daee918d1445b63c9d74418ee3266ab73073e8e0c932b7c895f7",
  "salt_hex": "4dbb3a05ec5040f029ad6aae870d0c3c082d0ce81554775f87a7462365f65e54",
  "nonce_hex": "e1a651d620e2030cafaf3e55",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000729|2027-01-07T00:00:00Z|18d75a93dfe5daee918d1445b63c9d74418ee3266ab73073e8e0c932b7c895f7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000729 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
