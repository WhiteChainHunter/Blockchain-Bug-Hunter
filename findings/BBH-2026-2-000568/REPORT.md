# [BBH-2026-2-000568] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000568` |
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
| **Plaintext Commitment (`SHA-256`)** | `488f9770735b268856702b7c90de5d812049eb5f5e46e5097ba8c0dbb432e809` |
| **Plaintext Size** | `1516` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000568",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1516,
  "plaintext_sha256": "488f9770735b268856702b7c90de5d812049eb5f5e46e5097ba8c0dbb432e809",
  "salt_hex": "633dd8034a287d19c6ee8924a42637d7e2c9678124ff77c8e1f6f33acda661d6",
  "nonce_hex": "e922cc0fdfd8530b29881272",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000568|2027-06-23T00:00:00Z|488f9770735b268856702b7c90de5d812049eb5f5e46e5097ba8c0dbb432e809",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000568 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
