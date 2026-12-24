# [BBH-2026-0-000966] S0 Critical — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000966` |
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
| **Plaintext Commitment (`SHA-256`)** | `9d03a88e5b662d6880aa03e5454ad1c36780decc9a374786c853c528e96fc8cb` |
| **Plaintext Size** | `1954` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000966",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1954,
  "plaintext_sha256": "9d03a88e5b662d6880aa03e5454ad1c36780decc9a374786c853c528e96fc8cb",
  "salt_hex": "eb1d44b13ab09a7046f7af86be8f4172e435a9c204ccfe2701abe369157d4234",
  "nonce_hex": "07608d04eb67752ed0924087",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000966|2027-01-24T00:00:00Z|9d03a88e5b662d6880aa03e5454ad1c36780decc9a374786c853c528e96fc8cb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000966 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
