# [BBH-2026-3-000789] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000789` |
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
| **Plaintext Commitment (`SHA-256`)** | `50c8a801d158b99cc2dd09ffd6aeff52e9bd32d0834ad1fc136c98544e89f7c2` |
| **Plaintext Size** | `1914` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000789",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1914,
  "plaintext_sha256": "50c8a801d158b99cc2dd09ffd6aeff52e9bd32d0834ad1fc136c98544e89f7c2",
  "salt_hex": "895d2b42325b20b9359d7998c614edb4570009e657127ba56b7c5af14d925d44",
  "nonce_hex": "4f16596b7414261d87e157a9",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000789|2027-01-07T00:00:00Z|50c8a801d158b99cc2dd09ffd6aeff52e9bd32d0834ad1fc136c98544e89f7c2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000789 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```
