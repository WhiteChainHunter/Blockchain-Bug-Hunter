# [BBH-2026-1-000969] S1 High — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000969` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `e86dc2462a17380549f97872e81fe9a4d2c32b3e1d66089eaa5c3a511d1d44ee` |
| **Plaintext Size** | `1648` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000969",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1648,
  "plaintext_sha256": "e86dc2462a17380549f97872e81fe9a4d2c32b3e1d66089eaa5c3a511d1d44ee",
  "salt_hex": "e7290c23cdd99864188ad558dc108fc4580a132869195aa96bb110815073e48f",
  "nonce_hex": "2d90ce39d4b97c97927f2004",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000969|2027-01-24T00:00:00Z|e86dc2462a17380549f97872e81fe9a4d2c32b3e1d66089eaa5c3a511d1d44ee",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000969 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
