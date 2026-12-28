# [BBH-2026-4-000876] S4 Info — Sealed (`CANARY-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000876` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `54fcfeb33171304cb6113e77c6d406747bb3c1025887db56ef9450a7eeb04f33` |
| **Plaintext Size** | `1718` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000876",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1718,
  "plaintext_sha256": "54fcfeb33171304cb6113e77c6d406747bb3c1025887db56ef9450a7eeb04f33",
  "salt_hex": "70f2aa45d621ca2987d4dbfd9963d8c845b723dc8e6f7910f3afbbd3c9d4bb52",
  "nonce_hex": "4baefa153492c4d022b839e0",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000876|2027-01-07T00:00:00Z|54fcfeb33171304cb6113e77c6d406747bb3c1025887db56ef9450a7eeb04f33",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000876 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
