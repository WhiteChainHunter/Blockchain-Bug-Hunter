# [BBH-2026-1-001005] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001005` |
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
| **Plaintext Commitment (`SHA-256`)** | `5000b59735ba820d089634cb81efca7733a2a127eecd0671e36c29001b07b880` |
| **Plaintext Size** | `1945` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001005",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1945,
  "plaintext_sha256": "5000b59735ba820d089634cb81efca7733a2a127eecd0671e36c29001b07b880",
  "salt_hex": "9b029896599adbc90fb8b46c9914901688bafa08f41c23f7c41dc63cc56a8473",
  "nonce_hex": "792a914472895331f64465b8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001005|2027-01-24T00:00:00Z|5000b59735ba820d089634cb81efca7733a2a127eecd0671e36c29001b07b880",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001005 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
