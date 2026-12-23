# [BBH-2026-3-000791] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000791` |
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
| **Plaintext Commitment (`SHA-256`)** | `5272956fd5408f0b8382475049713be24d0dd8555a3f11db8dede5396b6f3f7e` |
| **Plaintext Size** | `1536` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000791",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1536,
  "plaintext_sha256": "5272956fd5408f0b8382475049713be24d0dd8555a3f11db8dede5396b6f3f7e",
  "salt_hex": "2adb34bcb72af9d0fc4bd365cf97c97157b751533f388139dc90de018f72950f",
  "nonce_hex": "a9bebe240dfbf2f0a43728ec",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000791|2027-01-07T00:00:00Z|5272956fd5408f0b8382475049713be24d0dd8555a3f11db8dede5396b6f3f7e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000791 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
