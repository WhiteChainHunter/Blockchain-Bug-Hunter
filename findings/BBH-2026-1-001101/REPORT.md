# [BBH-2026-1-001101] S1 High — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001101` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `5c217d57cc1b5000fe11d5e9182c9452037ccbd90ad3d0a7af3e5f241346d4a7` |
| **Plaintext Size** | `3847` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001101",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3847,
  "plaintext_sha256": "5c217d57cc1b5000fe11d5e9182c9452037ccbd90ad3d0a7af3e5f241346d4a7",
  "salt_hex": "c688c006188439ad3748f4b3f71d3d53c3a7dfecbed44ef484a3c69cb4efa9dd",
  "nonce_hex": "3259cf7f795973a090ed80b8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001101|2027-01-25T00:00:00Z|5c217d57cc1b5000fe11d5e9182c9452037ccbd90ad3d0a7af3e5f241346d4a7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001101 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
