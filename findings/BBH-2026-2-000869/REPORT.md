# [BBH-2026-2-000869] S2 Medium — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000869` |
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
| **Plaintext Commitment (`SHA-256`)** | `208bf13db39d9ed988f8d4c805fcec0f7604f9d63c0a2116f58a94109845ac61` |
| **Plaintext Size** | `2057` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000869",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2057,
  "plaintext_sha256": "208bf13db39d9ed988f8d4c805fcec0f7604f9d63c0a2116f58a94109845ac61",
  "salt_hex": "38714889dee9e81c16a4aaa66ddd1b914ba26e4e49a9e2bc732209065a6ebebb",
  "nonce_hex": "72e4b67b4e711dc7c5d8aa84",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000869|2027-01-21T00:00:00Z|208bf13db39d9ed988f8d4c805fcec0f7604f9d63c0a2116f58a94109845ac61",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000869 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
