# [BBH-2026-1-000561] S1 High — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000561` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a181f8347c3984ca3f21b59c6d8fc6aac22d5187d284d95fb5e039f864d30024` |
| **Plaintext Size** | `2378` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000561",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2378,
  "plaintext_sha256": "a181f8347c3984ca3f21b59c6d8fc6aac22d5187d284d95fb5e039f864d30024",
  "salt_hex": "851ce0e6b64b01bd4d6f3cf89aceae6faa9036cb1a2eee3f0a12e9fb7fa59238",
  "nonce_hex": "6285575c8aad453300c602e7",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000561|2027-06-23T00:00:00Z|a181f8347c3984ca3f21b59c6d8fc6aac22d5187d284d95fb5e039f864d30024",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000561 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
