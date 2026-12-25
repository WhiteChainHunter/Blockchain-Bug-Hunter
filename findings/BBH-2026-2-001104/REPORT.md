# [BBH-2026-2-001104] S2 Medium — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001104` |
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
| **Plaintext Commitment (`SHA-256`)** | `058cddf633fec7e6ae2cbb4a5badb2631afbb91db83799910abc9bb0d8f5e8d4` |
| **Plaintext Size** | `1966` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001104",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1966,
  "plaintext_sha256": "058cddf633fec7e6ae2cbb4a5badb2631afbb91db83799910abc9bb0d8f5e8d4",
  "salt_hex": "0e6f8d8582292a2fd76538e5e4542fb493edf92ed1fdd3de37836875b82a56d6",
  "nonce_hex": "bfbbed86cbed509ee7c9b4f7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001104|2027-01-25T00:00:00Z|058cddf633fec7e6ae2cbb4a5badb2631afbb91db83799910abc9bb0d8f5e8d4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001104 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
