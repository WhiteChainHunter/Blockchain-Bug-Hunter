# [BBH-2026-2-000738] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000738` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `76740aed93161db7b6c7bfa83de2c01ee18f44857f5f353aeec84be33730eec5` |
| **Plaintext Size** | `1766` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000738",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1766,
  "plaintext_sha256": "76740aed93161db7b6c7bfa83de2c01ee18f44857f5f353aeec84be33730eec5",
  "salt_hex": "7ae8631482e414961b81e4c2d4d2b113106cf9e7bbc6e89167a57c5f4b3467ad",
  "nonce_hex": "4f919052bc22dcdcf38bc996",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000738|2027-01-07T00:00:00Z|76740aed93161db7b6c7bfa83de2c01ee18f44857f5f353aeec84be33730eec5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000738 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
