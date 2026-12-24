# [BBH-2026-1-001011] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001011` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c6898927f79ea6ec4649f6dbc785adbe1dd575e0f2a02fc767fb3c206b963b49` |
| **Plaintext Size** | `1557` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001011",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1557,
  "plaintext_sha256": "c6898927f79ea6ec4649f6dbc785adbe1dd575e0f2a02fc767fb3c206b963b49",
  "salt_hex": "ec815ac57c384b5a984bbbb41de38f05a894a02797039d596519732abd5507a4",
  "nonce_hex": "1fa358d1b6f62f3aa69dd9f1",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001011|2027-01-24T00:00:00Z|c6898927f79ea6ec4649f6dbc785adbe1dd575e0f2a02fc767fb3c206b963b49",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001011 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
