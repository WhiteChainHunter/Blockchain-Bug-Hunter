# [BBH-2026-1-000562] S1 High — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000562` |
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
| **Plaintext Commitment (`SHA-256`)** | `96c693f75d07fe487d96060f3d2e8b8193222fa4419705ed90650ac0f34c89ad` |
| **Plaintext Size** | `2095` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000562",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2095,
  "plaintext_sha256": "96c693f75d07fe487d96060f3d2e8b8193222fa4419705ed90650ac0f34c89ad",
  "salt_hex": "306b9663c67b55b6b234dea6720fcea7e37bcb7cc88a70d634d7e3f9153349ab",
  "nonce_hex": "2e8382d7045cb0aba23d15cc",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000562|2027-06-23T00:00:00Z|96c693f75d07fe487d96060f3d2e8b8193222fa4419705ed90650ac0f34c89ad",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000562 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
