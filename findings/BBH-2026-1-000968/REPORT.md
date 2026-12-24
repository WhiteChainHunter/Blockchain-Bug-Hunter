# [BBH-2026-1-000968] S1 High — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000968` |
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
| **Plaintext Commitment (`SHA-256`)** | `3b46329308b02237da8de08883b68e65433ff6d57f1b9b4c2b03d52853f80943` |
| **Plaintext Size** | `1763` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000968",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1763,
  "plaintext_sha256": "3b46329308b02237da8de08883b68e65433ff6d57f1b9b4c2b03d52853f80943",
  "salt_hex": "de835102eca045601944a44d45facb2f396e91dbeccbac7a2c65dab8daf38626",
  "nonce_hex": "de0fa960f82f7f1f8fe17806",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000968|2027-01-24T00:00:00Z|3b46329308b02237da8de08883b68e65433ff6d57f1b9b4c2b03d52853f80943",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000968 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```
