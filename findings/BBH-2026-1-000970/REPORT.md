# [BBH-2026-1-000970] S1 High — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000970` |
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
| **Plaintext Commitment (`SHA-256`)** | `751cbbf450a90a66b22d3c99cfb13885c1fe013bc7d0f0835509a988b2a462cf` |
| **Plaintext Size** | `1759` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000970",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1759,
  "plaintext_sha256": "751cbbf450a90a66b22d3c99cfb13885c1fe013bc7d0f0835509a988b2a462cf",
  "salt_hex": "9b7c5e369ebcafabebd3bb8459b9b4983ebf1120249e74db12ef92931a0236ac",
  "nonce_hex": "094ea2d55a8ab42b335b6b08",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000970|2027-01-24T00:00:00Z|751cbbf450a90a66b22d3c99cfb13885c1fe013bc7d0f0835509a988b2a462cf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000970 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
