# [BBH-2026-1-000563] S1 High — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000563` |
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
| **Plaintext Commitment (`SHA-256`)** | `46a7984393efd1392febe1a4e58729c3bf336ea8009885ec3839be362f5e4a88` |
| **Plaintext Size** | `2352` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000563",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2352,
  "plaintext_sha256": "46a7984393efd1392febe1a4e58729c3bf336ea8009885ec3839be362f5e4a88",
  "salt_hex": "c9c2158a4983c7cba8e74502183fdd7dd0d238bde57341f1dfa62dfa9d063e03",
  "nonce_hex": "d25dd43c364f91db9371afb4",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000563|2027-06-23T00:00:00Z|46a7984393efd1392febe1a4e58729c3bf336ea8009885ec3839be362f5e4a88",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000563 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
