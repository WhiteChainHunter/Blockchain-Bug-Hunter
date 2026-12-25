# [BBH-2026-0-001086] S0 Critical — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001086` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [qubic/core](https://github.com/qubic/core) |
| **Pinned Commit** | `9078b911e31e4d98c433a81fa54a0eb87ee13e24` (`v1.318.0 (Epoch 245)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:07Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUBIC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `69bc39e4f3791ed4c4a7a02cef0dc6352207f1c19250136fe92c834adadd165b` |
| **Plaintext Size** | `4026` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001086",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4026,
  "plaintext_sha256": "69bc39e4f3791ed4c4a7a02cef0dc6352207f1c19250136fe92c834adadd165b",
  "salt_hex": "c69098d27e46681540f07f652652fde916e89254e8572d2332f56e058162f2ff",
  "nonce_hex": "67c2baa908293f4cadfb84ae",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001086|2027-01-25T00:00:00Z|69bc39e4f3791ed4c4a7a02cef0dc6352207f1c19250136fe92c834adadd165b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001086 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
