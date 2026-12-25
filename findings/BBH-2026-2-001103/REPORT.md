# [BBH-2026-2-001103] S2 Medium — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001103` |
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
| **Plaintext Commitment (`SHA-256`)** | `73716636898a735defed3b7879fbbfbd731402e0fc00984aa362f9eb4f9b0f04` |
| **Plaintext Size** | `1484` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001103",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1484,
  "plaintext_sha256": "73716636898a735defed3b7879fbbfbd731402e0fc00984aa362f9eb4f9b0f04",
  "salt_hex": "88273c1353e96ca18e77de023341571cd1cd774732ec88aec47a12f4824ff8e3",
  "nonce_hex": "1b6bdb2ea3c90f1fb6ab3472",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001103|2027-01-25T00:00:00Z|73716636898a735defed3b7879fbbfbd731402e0fc00984aa362f9eb4f9b0f04",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001103 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
