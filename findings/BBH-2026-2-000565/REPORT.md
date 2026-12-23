# [BBH-2026-2-000565] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000565` |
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
| **Plaintext Commitment (`SHA-256`)** | `671cf11c1134076af8a4346607b6c0d960e141e40b3c28b76dfb8c7e2afcbab1` |
| **Plaintext Size** | `1574` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000565",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1574,
  "plaintext_sha256": "671cf11c1134076af8a4346607b6c0d960e141e40b3c28b76dfb8c7e2afcbab1",
  "salt_hex": "8350be7ae146a0b26b807535358c65fd6439d1cc401a3416bc5c30add1f84495",
  "nonce_hex": "f01c314a2b1dd731c3a8d4b9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000565|2027-06-23T00:00:00Z|671cf11c1134076af8a4346607b6c0d960e141e40b3c28b76dfb8c7e2afcbab1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000565 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
