# [BBH-2026-0-001080] S0 Critical — Sealed (`DGB-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `DigiByte-Core/digibyte` (`v9.26.x (develop)`, commit `c5449487c5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001080` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [DigiByte-Core/digibyte](https://github.com/DigiByte-Core/digibyte) |
| **Pinned Commit** | `c5449487c59e09171847255213d2d7b90122207b` (`v9.26.x (develop)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:02Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DGB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `07e34b9d61e46b25f809fde7a58fc33375f5641e4ea369c9c9f229b746159457` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4e6439defa6b6b7c6334373d80b49b8a3a004b5e188ec41e77341684fcd78804` |
| **Plaintext Size** | `4619` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001080",
  "key_id": "DGB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "07e34b9d61e46b25f809fde7a58fc33375f5641e4ea369c9c9f229b746159457",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:02Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4619,
  "plaintext_sha256": "4e6439defa6b6b7c6334373d80b49b8a3a004b5e188ec41e77341684fcd78804",
  "salt_hex": "75d6d728619cc8d5ad710d41a9dda16af14393854dd340c76a07aaf8a15a79bd",
  "nonce_hex": "4873b6a8b3642967b984e0c7",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001080|2027-01-25T00:00:00Z|4e6439defa6b6b7c6334373d80b49b8a3a004b5e188ec41e77341684fcd78804",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001080 --key-hex <256-hex-char-DGB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DGB-2026 --key-hex <256-hex-char-DGB-2026-key> --write
```
