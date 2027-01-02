# [BBH-2026-1-000867] S1 High — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000867` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `2023fe65cd23f4d2a2481e2891b62f5042503a5fa9ec00fd9b448578c2727d37` |
| **Plaintext Size** | `2477` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000867",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2477,
  "plaintext_sha256": "2023fe65cd23f4d2a2481e2891b62f5042503a5fa9ec00fd9b448578c2727d37",
  "salt_hex": "a8785e163e18dd1bd6b665b6ab2c6ca10f7d69a1f21f368d6c0c3e8c810031ec",
  "nonce_hex": "a33f523024544acc7bc82ceb",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000867|2027-01-21T00:00:00Z|2023fe65cd23f4d2a2481e2891b62f5042503a5fa9ec00fd9b448578c2727d37",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000867 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
