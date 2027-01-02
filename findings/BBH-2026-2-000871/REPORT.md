# [BBH-2026-2-000871] S2 Medium — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000871` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `36edd3c179f5a2a9ced0c94ad7dd1b09569a784a4bb9334b8c4832703695a6af` |
| **Plaintext Size** | `2500` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000871",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2500,
  "plaintext_sha256": "36edd3c179f5a2a9ced0c94ad7dd1b09569a784a4bb9334b8c4832703695a6af",
  "salt_hex": "ba0bc411443df67009d88ed0ec41498e742dbfcd89dc71a5bc655cd8b90b9303",
  "nonce_hex": "1a8247e1bcf7010a575d1243",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000871|2027-01-21T00:00:00Z|36edd3c179f5a2a9ced0c94ad7dd1b09569a784a4bb9334b8c4832703695a6af",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000871 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
