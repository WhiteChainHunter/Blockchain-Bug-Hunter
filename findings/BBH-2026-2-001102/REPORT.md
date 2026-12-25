# [BBH-2026-2-001102] S2 Medium — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001102` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [SiaFoundation/core](https://github.com/SiaFoundation/core) |
| **Pinned Commit** | `c88061c7db72b7ff6977dc2e4707394105991411` (`v2 (core + coreutils)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:08Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f952e6bca64ff1f07260e059921621a8f97bf9f6066b6259b4f0a9258e5dd3c4` |
| **Plaintext Size** | `1814` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001102",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1814,
  "plaintext_sha256": "f952e6bca64ff1f07260e059921621a8f97bf9f6066b6259b4f0a9258e5dd3c4",
  "salt_hex": "dec058406f0f63ade824e0a98b043336054c916e0cae05a3826fe210a51ed2f9",
  "nonce_hex": "054b1b43d22558e6cf399d8c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001102|2027-01-25T00:00:00Z|f952e6bca64ff1f07260e059921621a8f97bf9f6066b6259b4f0a9258e5dd3c4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001102 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
