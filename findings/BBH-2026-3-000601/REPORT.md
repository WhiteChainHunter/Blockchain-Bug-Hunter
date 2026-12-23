# [BBH-2026-3-000601] S3 Low — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000601` |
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
| **Plaintext Commitment (`SHA-256`)** | `5b18b71ba31cb38fa53c822aaa8d52d0c2a9ca924bde70fc7dfb82175a61d598` |
| **Plaintext Size** | `2584` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000601",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2584,
  "plaintext_sha256": "5b18b71ba31cb38fa53c822aaa8d52d0c2a9ca924bde70fc7dfb82175a61d598",
  "salt_hex": "c1cebaa506b17be406ec5ab16a070c6fc37c1e31d49bcff39c6471ffca176cf2",
  "nonce_hex": "6908f02aed9c483166ff10e2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000601|2027-06-23T00:00:00Z|5b18b71ba31cb38fa53c822aaa8d52d0c2a9ca924bde70fc7dfb82175a61d598",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000601 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
