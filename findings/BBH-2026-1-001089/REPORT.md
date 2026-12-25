# [BBH-2026-1-001089] S1 High — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001089` |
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
| **Plaintext Commitment (`SHA-256`)** | `42e0e639150db13634c1eac6a4e16dea380a197105defd230cea01a910b48c33` |
| **Plaintext Size** | `3023` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001089",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3023,
  "plaintext_sha256": "42e0e639150db13634c1eac6a4e16dea380a197105defd230cea01a910b48c33",
  "salt_hex": "978b83e4b7b6f0065f16cb8b6592f30a75b7d6951eca7acf2176d1e8a0acdad9",
  "nonce_hex": "ec44d70f1bf1dd5129f11178",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001089|2027-01-25T00:00:00Z|42e0e639150db13634c1eac6a4e16dea380a197105defd230cea01a910b48c33",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001089 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
