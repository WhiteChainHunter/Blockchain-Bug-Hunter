# [BBH-2026-2-000737] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000737` |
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
| **Plaintext Commitment (`SHA-256`)** | `aa39d01bb98061ed958d1000534461eb846092fbfcd99bc449b7c81dc2c9757e` |
| **Plaintext Size** | `1576` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000737",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1576,
  "plaintext_sha256": "aa39d01bb98061ed958d1000534461eb846092fbfcd99bc449b7c81dc2c9757e",
  "salt_hex": "a0b997564b9d59325de7be8f4ca374b94f2ce0ad4f9c7212b013a2d77153437d",
  "nonce_hex": "7f669ff6e3aed06c7cf795fc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000737|2027-01-07T00:00:00Z|aa39d01bb98061ed958d1000534461eb846092fbfcd99bc449b7c81dc2c9757e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000737 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
