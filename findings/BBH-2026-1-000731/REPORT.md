# [BBH-2026-1-000731] S1 High — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000731` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `b97b5e3402034d09686aca5c5e3453a85e8bf27b9c17ad97058a5ed4ad5f6221` |
| **Plaintext Size** | `2460` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000731",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2460,
  "plaintext_sha256": "b97b5e3402034d09686aca5c5e3453a85e8bf27b9c17ad97058a5ed4ad5f6221",
  "salt_hex": "433e3cf52e245972d445c3a4ac4d2c24f7ef772838c6e5a0a5693ee594a50c05",
  "nonce_hex": "607536328cad990002d7d78b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000731|2027-01-07T00:00:00Z|b97b5e3402034d09686aca5c5e3453a85e8bf27b9c17ad97058a5ed4ad5f6221",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000731 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
