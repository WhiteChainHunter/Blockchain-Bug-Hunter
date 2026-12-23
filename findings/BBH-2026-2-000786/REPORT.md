# [BBH-2026-2-000786] S2 Medium — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000786` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `b0f7214e735834c30d8dbf764357153b581665382c917d8060f93f5bf73c81fc` |
| **Plaintext Size** | `3930` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000786",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3930,
  "plaintext_sha256": "b0f7214e735834c30d8dbf764357153b581665382c917d8060f93f5bf73c81fc",
  "salt_hex": "3d69c9db0ca9dbb6ffccbd6f007cd798e15a2f3a7aaccc3fa8f31323696decf5",
  "nonce_hex": "23a3e0fed32f855f0111a574",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000786|2027-01-07T00:00:00Z|b0f7214e735834c30d8dbf764357153b581665382c917d8060f93f5bf73c81fc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000786 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
