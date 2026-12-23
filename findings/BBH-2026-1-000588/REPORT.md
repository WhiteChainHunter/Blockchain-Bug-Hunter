# [BBH-2026-1-000588] S1 High — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000588` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `21cb6022bb853fca34818704829081b09ad42ea6adc6279d8ffc5ba88abbb5cd` |
| **Plaintext Size** | `4716` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000588",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4716,
  "plaintext_sha256": "21cb6022bb853fca34818704829081b09ad42ea6adc6279d8ffc5ba88abbb5cd",
  "salt_hex": "bfea3d2cf2310aaa71b37a0adfb2280bcc2e55510db6333d05fd14e946882653",
  "nonce_hex": "fe60d3da0112ac003c532fe4",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000588|2027-06-23T00:00:00Z|21cb6022bb853fca34818704829081b09ad42ea6adc6279d8ffc5ba88abbb5cd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000588 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
