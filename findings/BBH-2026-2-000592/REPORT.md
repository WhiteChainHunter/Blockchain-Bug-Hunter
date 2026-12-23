# [BBH-2026-2-000592] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000592` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `6a87ad9ff16e606055fe7ef8d59a4ba0b5a918ad241aab34d0f60ba2d54e4f45` |
| **Plaintext Size** | `3287` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000592",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3287,
  "plaintext_sha256": "6a87ad9ff16e606055fe7ef8d59a4ba0b5a918ad241aab34d0f60ba2d54e4f45",
  "salt_hex": "ff8a433b32548265b558a9e17e4343c60b3bcbbb0879c7d7a296ed708f2254a8",
  "nonce_hex": "ce34c9f837752fcfcc408c61",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000592|2027-06-23T00:00:00Z|6a87ad9ff16e606055fe7ef8d59a4ba0b5a918ad241aab34d0f60ba2d54e4f45",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000592 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
