# [BBH-2026-3-000572] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000572` |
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
| **Plaintext Commitment (`SHA-256`)** | `9ade3c577ccdc173be130d02e9931c54056b0194c08191849b04fc5c4ab7cc22` |
| **Plaintext Size** | `1491` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000572",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1491,
  "plaintext_sha256": "9ade3c577ccdc173be130d02e9931c54056b0194c08191849b04fc5c4ab7cc22",
  "salt_hex": "b33a269b7e1aea19c9eb6815136634fc6a8969a546c9902a708ac6c596d81185",
  "nonce_hex": "c800aa841ef1e67492eaf801",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000572|2027-06-23T00:00:00Z|9ade3c577ccdc173be130d02e9931c54056b0194c08191849b04fc5c4ab7cc22",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000572 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
