# [BBH-2026-3-000875] S3 Low — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000875` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #47`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/47) · [`426b28c5`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/426b28c58d0279005cbc81161412473859cb7dbc)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `6b191c6a3893ee4ede0c42bc3880be95d6966eb3f56b84b30063790da6a16dc5` |
| **Plaintext Size** | `1561` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000875",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1561,
  "plaintext_sha256": "6b191c6a3893ee4ede0c42bc3880be95d6966eb3f56b84b30063790da6a16dc5",
  "salt_hex": "5c08bcf8484860e8bde53eeb3116b89e595500fbcf273ae18b3a82ccd9fcadbd",
  "nonce_hex": "cd7678bd0573ccb76ccf91bb",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000875|2027-01-21T00:00:00Z|6b191c6a3893ee4ede0c42bc3880be95d6966eb3f56b84b30063790da6a16dc5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000875 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
