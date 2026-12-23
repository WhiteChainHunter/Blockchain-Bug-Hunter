# [BBH-2026-2-000746] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000746` |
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
| **Plaintext Commitment (`SHA-256`)** | `e7396328ef1eb689f232e708fe40330e6ddb228b956d2a11077797723f47ae5c` |
| **Plaintext Size** | `1575` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000746",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1575,
  "plaintext_sha256": "e7396328ef1eb689f232e708fe40330e6ddb228b956d2a11077797723f47ae5c",
  "salt_hex": "79db31ae43e8df49c932911182c5d899e57877a26e7d7c13cb67705cbeff6ac3",
  "nonce_hex": "e25e903e3c3a7822394f1cb5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000746|2027-01-07T00:00:00Z|e7396328ef1eb689f232e708fe40330e6ddb228b956d2a11077797723f47ae5c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000746 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
