# [BBH-2026-2-000598] S2 Medium — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000598` |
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
| **Plaintext Commitment (`SHA-256`)** | `b85dd15f2878b79b5278f14a9823ff224859080d35481e5d6f880eed0e330024` |
| **Plaintext Size** | `2819` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000598",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2819,
  "plaintext_sha256": "b85dd15f2878b79b5278f14a9823ff224859080d35481e5d6f880eed0e330024",
  "salt_hex": "4405c167710ca84737ce2c8e17052a946fd8b3bb5c13b01f6e8b9b33a18893ac",
  "nonce_hex": "56ebcaeef1b01b952bf1d04d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000598|2027-06-23T00:00:00Z|b85dd15f2878b79b5278f14a9823ff224859080d35481e5d6f880eed0e330024",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000598 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
