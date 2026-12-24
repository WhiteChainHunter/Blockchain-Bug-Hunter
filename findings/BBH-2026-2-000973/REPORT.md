# [BBH-2026-2-000973] S2 Medium — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000973` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `b97a9c755ca810a39516c84979f9f056b0a69ff508ca2b95fff4e923f5092ad7` |
| **Plaintext Size** | `1499` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000973",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1499,
  "plaintext_sha256": "b97a9c755ca810a39516c84979f9f056b0a69ff508ca2b95fff4e923f5092ad7",
  "salt_hex": "f1866c7e2b8d62ffc6ea4585628f9a52b742cef437cb517c1995debff0f39a9e",
  "nonce_hex": "05cdd0d4ac955b6e28278cd5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000973|2027-01-24T00:00:00Z|b97a9c755ca810a39516c84979f9f056b0a69ff508ca2b95fff4e923f5092ad7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000973 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
