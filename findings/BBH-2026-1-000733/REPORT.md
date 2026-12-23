# [BBH-2026-1-000733] S1 High — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000733` |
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
| **Plaintext Commitment (`SHA-256`)** | `f69a7b708c54c104c59f89d920de1aad549740eb5ddd34293dbea6780b7db50a` |
| **Plaintext Size** | `1936` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000733",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1936,
  "plaintext_sha256": "f69a7b708c54c104c59f89d920de1aad549740eb5ddd34293dbea6780b7db50a",
  "salt_hex": "5899997de5be985f9d9652cad8dbdc0ca2a6e0353bf2866d1942f101856f8ab5",
  "nonce_hex": "d18a8163205f513cb659bb1b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000733|2027-01-07T00:00:00Z|f69a7b708c54c104c59f89d920de1aad549740eb5ddd34293dbea6780b7db50a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000733 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
