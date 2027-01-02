# [BBH-2026-2-000872] S2 Medium — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000872` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` (partial remediation in [`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #47`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/47) · [`426b28c5`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/426b28c58d0279005cbc81161412473859cb7dbc)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2e6f892246e3ffbf0a9aab0809fa3e22242c32f468d582e93f9a6f7fa29302bf` |
| **Plaintext Size** | `1550` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000872",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1550,
  "plaintext_sha256": "2e6f892246e3ffbf0a9aab0809fa3e22242c32f468d582e93f9a6f7fa29302bf",
  "salt_hex": "f7f5fa1406c2bc4953086596103fad700ebf281ad01203e0b9ba79f6e7a031db",
  "nonce_hex": "1616523d46041b27364a7815",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000872|2027-01-21T00:00:00Z|2e6f892246e3ffbf0a9aab0809fa3e22242c32f468d582e93f9a6f7fa29302bf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000872 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
