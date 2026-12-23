# [BBH-2026-3-000793] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000793` |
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
| **Plaintext Commitment (`SHA-256`)** | `0d9daea43eff470511c6c9305226b8cf1bb341bd3acfdb0fda0ac021f7515037` |
| **Plaintext Size** | `2310` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000793",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2310,
  "plaintext_sha256": "0d9daea43eff470511c6c9305226b8cf1bb341bd3acfdb0fda0ac021f7515037",
  "salt_hex": "0cc5b31df8b7d23976df7048fa01fafc504f238c393bb7eb79cf4f166b8618e6",
  "nonce_hex": "ade5c3f9a404dd8ae9f9dc6a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000793|2027-01-07T00:00:00Z|0d9daea43eff470511c6c9305226b8cf1bb341bd3acfdb0fda0ac021f7515037",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000793 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
