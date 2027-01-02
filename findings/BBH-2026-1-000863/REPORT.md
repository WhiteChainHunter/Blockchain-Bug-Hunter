# [BBH-2026-1-000863] S1 High — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000863` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #44`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/44) · [`962574c3`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/962574c3fceae262acfed3c81642bb9b8e83af82)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1852ab14846d42203215e575bf7e95d48506a4a7073031c665776102258eb1b7` |
| **Plaintext Size** | `2805` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000863",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2805,
  "plaintext_sha256": "1852ab14846d42203215e575bf7e95d48506a4a7073031c665776102258eb1b7",
  "salt_hex": "eb37e5d1ce33a8fd5a79498173a8c34b2ea64c7de4248896bd45004c85dd24be",
  "nonce_hex": "681635395017ab2df8755342",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000863|2027-01-21T00:00:00Z|1852ab14846d42203215e575bf7e95d48506a4a7073031c665776102258eb1b7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000863 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
