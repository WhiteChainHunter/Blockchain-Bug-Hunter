# [BBH-2026-3-000573] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000573` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `76cf1f52e70d5a5473f997cf23b87b8ed5985302b5539b7541e06bbc9c75151e` |
| **Plaintext Size** | `1535` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000573",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1535,
  "plaintext_sha256": "76cf1f52e70d5a5473f997cf23b87b8ed5985302b5539b7541e06bbc9c75151e",
  "salt_hex": "759c9b1d51a197467bea9ff054b870f818d8189dc81fa4465f91a8e5b6de4adc",
  "nonce_hex": "44af6c89e7212788c78b1a6a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000573|2027-06-23T00:00:00Z|76cf1f52e70d5a5473f997cf23b87b8ed5985302b5539b7541e06bbc9c75151e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000573 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
