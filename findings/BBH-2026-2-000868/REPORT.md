# [BBH-2026-2-000868] S2 Medium — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000868` |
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
| **Plaintext Commitment (`SHA-256`)** | `8a990f4cd752b6784099c9a73728ffc6dc31428fbad19f9a4a8f6112dc72fb66` |
| **Plaintext Size** | `2004` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000868",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2004,
  "plaintext_sha256": "8a990f4cd752b6784099c9a73728ffc6dc31428fbad19f9a4a8f6112dc72fb66",
  "salt_hex": "53a5a059a3efc2aea624e7819ed0bad2b3467b43727c9c7f432f36a751d40850",
  "nonce_hex": "c6beb604d04550871506acf2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000868|2027-01-21T00:00:00Z|8a990f4cd752b6784099c9a73728ffc6dc31428fbad19f9a4a8f6112dc72fb66",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000868 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
