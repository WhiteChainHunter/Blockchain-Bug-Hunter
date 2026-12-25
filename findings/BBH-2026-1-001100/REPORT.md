# [BBH-2026-1-001100] S1 High — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001100` |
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
| **Plaintext Commitment (`SHA-256`)** | `17662f0271939bb90da1e461131ae8b0ce30b6c93f79c4d0d518d0ea79f86b35` |
| **Plaintext Size** | `3095` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001100",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3095,
  "plaintext_sha256": "17662f0271939bb90da1e461131ae8b0ce30b6c93f79c4d0d518d0ea79f86b35",
  "salt_hex": "d925e138c42f2de01121cff782c98e3546b7ed1d0c4a354cb2741161abce82f6",
  "nonce_hex": "3bcd26f45360ac2bdd15aa81",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001100|2027-01-25T00:00:00Z|17662f0271939bb90da1e461131ae8b0ce30b6c93f79c4d0d518d0ea79f86b35",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001100 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
