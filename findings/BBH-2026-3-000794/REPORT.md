# [BBH-2026-3-000794] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000794` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTCQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1cf5579d3c18fd432d12c5eb15aab9164fba941e9d2c491067ebc685d6db2542` |
| **Plaintext Size** | `2396` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000794",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2396,
  "plaintext_sha256": "1cf5579d3c18fd432d12c5eb15aab9164fba941e9d2c491067ebc685d6db2542",
  "salt_hex": "d7724172c2b2f18ca9596b1bb72cfb012083cdd746659d714b7d58218934e65a",
  "nonce_hex": "328e0ce3b8ea79ea3364d059",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000794|2027-01-07T00:00:00Z|1cf5579d3c18fd432d12c5eb15aab9164fba941e9d2c491067ebc685d6db2542",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000794 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
