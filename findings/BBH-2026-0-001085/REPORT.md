# [BBH-2026-0-001085] S0 Critical — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001085` |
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
| **Plaintext Commitment (`SHA-256`)** | `cd45669c765d20ddd5000cfe29efac2ef721f699efcb1f03ebdd6f0b02690b5e` |
| **Plaintext Size** | `4284` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001085",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4284,
  "plaintext_sha256": "cd45669c765d20ddd5000cfe29efac2ef721f699efcb1f03ebdd6f0b02690b5e",
  "salt_hex": "2b3e8a9758650235f949fe6088ef210261982523c54e80827bc4917c18adbc31",
  "nonce_hex": "50bad0066832ca543b2dd15f",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001085|2027-01-25T00:00:00Z|cd45669c765d20ddd5000cfe29efac2ef721f699efcb1f03ebdd6f0b02690b5e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001085 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
