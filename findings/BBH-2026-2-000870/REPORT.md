# [BBH-2026-2-000870] S2 Medium — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000870` |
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
| **Plaintext Commitment (`SHA-256`)** | `4f954222608e02f51d5ce7436fe3703864fc5e2216ef06043c20808fa8434505` |
| **Plaintext Size** | `2213` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000870",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2213,
  "plaintext_sha256": "4f954222608e02f51d5ce7436fe3703864fc5e2216ef06043c20808fa8434505",
  "salt_hex": "eb0f360717a4d2a21aa78d6eb4012aae1450adced7d573b4a8bd0904fe235215",
  "nonce_hex": "39a0351c9e411e76edaa82d7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000870|2027-01-21T00:00:00Z|4f954222608e02f51d5ce7436fe3703864fc5e2216ef06043c20808fa8434505",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000870 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
