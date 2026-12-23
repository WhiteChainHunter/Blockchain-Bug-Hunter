# [BBH-2026-2-000570] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000570` |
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
| **Plaintext Commitment (`SHA-256`)** | `e027b0435e4ccd1a40b5ab130372fe80f54fdd0bbf71a81b1518b2928742b804` |
| **Plaintext Size** | `1537` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000570",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1537,
  "plaintext_sha256": "e027b0435e4ccd1a40b5ab130372fe80f54fdd0bbf71a81b1518b2928742b804",
  "salt_hex": "31ac74b1b8782d8009e7b7d53858baf0cff8bd9cbf619402dcc2d2e23ac3bb69",
  "nonce_hex": "a0ea44b1e12097d8ad180a70",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000570|2027-06-23T00:00:00Z|e027b0435e4ccd1a40b5ab130372fe80f54fdd0bbf71a81b1518b2928742b804",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000570 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
