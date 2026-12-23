# [BBH-2026-2-000594] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000594` |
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
| **Plaintext Commitment (`SHA-256`)** | `628044fa44bd478c842b9f64bd34347295f2d107810e967dfeb1312cf202f445` |
| **Plaintext Size** | `3909` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000594",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3909,
  "plaintext_sha256": "628044fa44bd478c842b9f64bd34347295f2d107810e967dfeb1312cf202f445",
  "salt_hex": "3ebb7c1c7f81bf18b3b9b62e504f2b794b367a47addad869a6da681f3607f52b",
  "nonce_hex": "3584dcfe55359ee0bb3c8aa9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000594|2027-06-23T00:00:00Z|628044fa44bd478c842b9f64bd34347295f2d107810e967dfeb1312cf202f445",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000594 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
