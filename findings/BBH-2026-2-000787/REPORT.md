# [BBH-2026-2-000787] S2 Medium — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000787` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`562ed653`](https://github.com/btcqproof/bitcoin/commit/562ed6539c9ebefd0e8540a00dfb0e3b8de579d1)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTCQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `af948ba232e1cf03d9b95ea3e17b48e2dfd0b9729e4e6b2867319f074d019efe` |
| **Plaintext Size** | `3543` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000787",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3543,
  "plaintext_sha256": "af948ba232e1cf03d9b95ea3e17b48e2dfd0b9729e4e6b2867319f074d019efe",
  "salt_hex": "ba8581bed90607dad95ca780beb0222f1a9d89acca6547a34376664b2f306665",
  "nonce_hex": "4d58b5d2e66b9b3709cb4c90",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000787|2027-01-07T00:00:00Z|af948ba232e1cf03d9b95ea3e17b48e2dfd0b9729e4e6b2867319f074d019efe",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000787 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
