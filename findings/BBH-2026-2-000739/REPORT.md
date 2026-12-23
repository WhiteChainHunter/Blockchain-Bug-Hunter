# [BBH-2026-2-000739] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000739` |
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
| **Plaintext Commitment (`SHA-256`)** | `4647dd8374e8db39ac334e7080f070e554dcf8b98b2fc979ea834c51a5466d65` |
| **Plaintext Size** | `1744` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000739",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1744,
  "plaintext_sha256": "4647dd8374e8db39ac334e7080f070e554dcf8b98b2fc979ea834c51a5466d65",
  "salt_hex": "892cc5d83652ebb9ae652b3006e47002fd56ace8cd457ae942ff8ceabea0ba70",
  "nonce_hex": "8ffb6c888fba4d7da4773727",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000739|2027-01-07T00:00:00Z|4647dd8374e8db39ac334e7080f070e554dcf8b98b2fc979ea834c51a5466d65",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000739 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
