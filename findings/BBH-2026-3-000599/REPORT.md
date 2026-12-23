# [BBH-2026-3-000599] S3 Low — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000599` |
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
| **Plaintext Commitment (`SHA-256`)** | `6081cbfdce10f8614dd8f445e5053f05e515445819a54d8afe110653a965fcc7` |
| **Plaintext Size** | `3130` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000599",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3130,
  "plaintext_sha256": "6081cbfdce10f8614dd8f445e5053f05e515445819a54d8afe110653a965fcc7",
  "salt_hex": "9313ed70b68ed3d8745cfb35174ce0f2f256cc81983df68d63b1c520e7f5aeb2",
  "nonce_hex": "169a787eb9ba5bd7e56e4875",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000599|2027-06-23T00:00:00Z|6081cbfdce10f8614dd8f445e5053f05e515445819a54d8afe110653a965fcc7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000599 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
