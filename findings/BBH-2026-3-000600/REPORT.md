# [BBH-2026-3-000600] S3 Low — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000600` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SEI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f3462e8039ae5280a5da9329cf81f8392381ba3f54e947fcc8c1967d5777f809` |
| **Plaintext Size** | `4432` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000600",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4432,
  "plaintext_sha256": "f3462e8039ae5280a5da9329cf81f8392381ba3f54e947fcc8c1967d5777f809",
  "salt_hex": "0d864c9a110a0c41fbcbc9d936e0912ba439dc597db2fae9253c6c312c9eb0b7",
  "nonce_hex": "b00c7dc0574b3f4ea91e5be4",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000600|2027-06-23T00:00:00Z|f3462e8039ae5280a5da9329cf81f8392381ba3f54e947fcc8c1967d5777f809",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000600 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
