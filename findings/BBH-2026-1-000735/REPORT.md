# [BBH-2026-1-000735] S1 High — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000735` |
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
| **Plaintext Commitment (`SHA-256`)** | `19733aeae51099939f0870d87be433334f1b31dc3035d1dbc6ff4b854ab6ba9e` |
| **Plaintext Size** | `1981` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000735",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1981,
  "plaintext_sha256": "19733aeae51099939f0870d87be433334f1b31dc3035d1dbc6ff4b854ab6ba9e",
  "salt_hex": "2be8f737d23fba18a0c2a803701777e20cefa84c1151b9c1ecdab5b8669b956f",
  "nonce_hex": "15796fc8c3e86e3188efb469",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000735|2027-01-07T00:00:00Z|19733aeae51099939f0870d87be433334f1b31dc3035d1dbc6ff4b854ab6ba9e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000735 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
