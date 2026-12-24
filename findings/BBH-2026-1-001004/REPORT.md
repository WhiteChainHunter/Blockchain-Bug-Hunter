# [BBH-2026-1-001004] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001004` |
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
| **Plaintext Commitment (`SHA-256`)** | `2fb0343d0056c49cd33a64b9b0ac431ae1d81708e5ac9d33e16932b60f169b1a` |
| **Plaintext Size** | `1826` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001004",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1826,
  "plaintext_sha256": "2fb0343d0056c49cd33a64b9b0ac431ae1d81708e5ac9d33e16932b60f169b1a",
  "salt_hex": "115e944ada85f79ba0deb5c534d0344f27d57a989d2b20346654708f623f5f40",
  "nonce_hex": "4a485f2d8338f933cf5c37f8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001004|2027-01-24T00:00:00Z|2fb0343d0056c49cd33a64b9b0ac431ae1d81708e5ac9d33e16932b60f169b1a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001004 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
