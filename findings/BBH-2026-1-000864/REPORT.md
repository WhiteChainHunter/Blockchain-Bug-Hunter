# [BBH-2026-1-000864] S1 High — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000864` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #42`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/42) · [`PR #46`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/46) · [`a6904818`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/a6904818eb4a04fb443c4f7dcb2741bc81e0dd40) · activates `2027-01-14`) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `974fa8963d164a36fffe49f3012bf96dd16f24c5ee965106908f1cd967503ddc` |
| **Plaintext Size** | `4956` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000864",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4956,
  "plaintext_sha256": "974fa8963d164a36fffe49f3012bf96dd16f24c5ee965106908f1cd967503ddc",
  "salt_hex": "32bd4c70f52a6a1216c9ba56eb1b924e99ddb60e19f772bdf34715fbf986e916",
  "nonce_hex": "a4847af0def5675cf6195a91",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000864|2027-01-21T00:00:00Z|974fa8963d164a36fffe49f3012bf96dd16f24c5ee965106908f1cd967503ddc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000864 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
