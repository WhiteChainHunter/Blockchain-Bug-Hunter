# [BBH-2026-2-000564] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000564` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `e714516211610f2640380d54ecd47322dbc5c939e7253a10d5064251bdedbcc2` |
| **Plaintext Size** | `1930` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000564",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1930,
  "plaintext_sha256": "e714516211610f2640380d54ecd47322dbc5c939e7253a10d5064251bdedbcc2",
  "salt_hex": "af06eac904a25e0132008d67123acf126d46244bb97d7332c9495e56c48f2965",
  "nonce_hex": "c67dca9ae11ac4692869bf20",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000564|2027-06-23T00:00:00Z|e714516211610f2640380d54ecd47322dbc5c939e7253a10d5064251bdedbcc2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000564 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
