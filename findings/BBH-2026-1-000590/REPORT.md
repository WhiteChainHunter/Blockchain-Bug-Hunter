# [BBH-2026-1-000590] S1 High — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000590` |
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
| **Plaintext Commitment (`SHA-256`)** | `d16075ee68894475130496b1725591beec2b6a57d0ac267716058283e80484f5` |
| **Plaintext Size** | `4800` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000590",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4800,
  "plaintext_sha256": "d16075ee68894475130496b1725591beec2b6a57d0ac267716058283e80484f5",
  "salt_hex": "387daee80b51c244ce707b82ac02fed1394667b6a2aa3ba1f64428b75a786587",
  "nonce_hex": "28bcc4495d913c068b2e1898",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000590|2027-06-23T00:00:00Z|d16075ee68894475130496b1725591beec2b6a57d0ac267716058283e80484f5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000590 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
