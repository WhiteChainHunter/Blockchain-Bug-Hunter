# [BBH-2026-2-001105] S2 Medium — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001105` |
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
| **Plaintext Commitment (`SHA-256`)** | `a080993e5995eec511f1c30fc1cf80fbfc61b7f83085e5a2161fd8c83f108bba` |
| **Plaintext Size** | `1485` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001105",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1485,
  "plaintext_sha256": "a080993e5995eec511f1c30fc1cf80fbfc61b7f83085e5a2161fd8c83f108bba",
  "salt_hex": "1d9091a2cc2825093c08134ce028065be67a32badb8cf21f40ecf8db749060f3",
  "nonce_hex": "b94d629a39453a07a8fd7e4c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001105|2027-01-25T00:00:00Z|a080993e5995eec511f1c30fc1cf80fbfc61b7f83085e5a2161fd8c83f108bba",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001105 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
