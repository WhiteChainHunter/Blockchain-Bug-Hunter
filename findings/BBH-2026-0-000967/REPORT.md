# [BBH-2026-0-000967] S0 Critical — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000967` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [super-quantum/qubitcoin](https://github.com/super-quantum/qubitcoin) |
| **Pinned Commit** | `6c4f95a4c9b8975526fc7cb2eb32c721ab178cde` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official security email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QBIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d329dd9bc8714598bb2c08f9ffb698b8ccb01d60c3ebdf7df707e7a76255837b` |
| **Plaintext Size** | `2054` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000967",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2054,
  "plaintext_sha256": "d329dd9bc8714598bb2c08f9ffb698b8ccb01d60c3ebdf7df707e7a76255837b",
  "salt_hex": "e285f145e9dd3088482560908360d03d37c2b517a14efa9b24e9a742931add7f",
  "nonce_hex": "8d26d9b9cd360573d5be41fe",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000967|2027-01-24T00:00:00Z|d329dd9bc8714598bb2c08f9ffb698b8ccb01d60c3ebdf7df707e7a76255837b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000967 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
