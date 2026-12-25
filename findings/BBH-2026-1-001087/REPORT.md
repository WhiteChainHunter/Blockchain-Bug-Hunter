# [BBH-2026-1-001087] S1 High — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001087` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `083b318061c198260b40a261fed01b374934ffd9cb5877917e2b2eb373a50405` |
| **Plaintext Size** | `2426` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001087",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2426,
  "plaintext_sha256": "083b318061c198260b40a261fed01b374934ffd9cb5877917e2b2eb373a50405",
  "salt_hex": "1fbb7778ba46f2fae04ba7b61dcfbbf88b8e45f7e5a1b6b8bc2c9d3cf50fedb9",
  "nonce_hex": "4d03afa22a362236b07c19d2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001087|2027-01-25T00:00:00Z|083b318061c198260b40a261fed01b374934ffd9cb5877917e2b2eb373a50405",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001087 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
