# [BBH-2026-3-000792] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000792` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`cd950e23`](https://github.com/btcqproof/bitcoin/commit/cd950e23f9e951e6511af504fb0777c0b6a47992) · [`mainnet-20261226`](https://github.com/btcqproof/bitcoin/releases/tag/mainnet-20261226)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTCQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fe8d0466b87c3eef24cac0fcb53f3b1c2c58756204c123dd4e62f6e50c795965` |
| **Plaintext Size** | `2761` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000792",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2761,
  "plaintext_sha256": "fe8d0466b87c3eef24cac0fcb53f3b1c2c58756204c123dd4e62f6e50c795965",
  "salt_hex": "27ca055d68968cae2e830083bd06065dfc07936951635e479bcea9aae2988a3f",
  "nonce_hex": "bc2fe6759d430047707129dd",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000792|2027-01-07T00:00:00Z|fe8d0466b87c3eef24cac0fcb53f3b1c2c58756204c123dd4e62f6e50c795965",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000792 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
