# [BBH-2026-1-001168] S1 High — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001168` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [XDagger/xdagj](https://github.com/XDagger/xdagj) |
| **Pinned Commit** | `ac2c145711dd989e6f14cd2f39c7160aade43d50` (`master (v0.8.4)`) |
| **Embargo Window** | 15 days (Sealed `2026-12-31T07:57:34Z` -> Scheduled Unlock `2027-01-15`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `XDagger/xdagj`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `XDAG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `7dd5a72c59196ec3e30b500610cc676fa39f33fb71d9f12a7d2c9df6db2a7c20` |
| **Plaintext Size** | `3339` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001168",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3339,
  "plaintext_sha256": "7dd5a72c59196ec3e30b500610cc676fa39f33fb71d9f12a7d2c9df6db2a7c20",
  "salt_hex": "3505b31d0aa3bb99fc0c7e008756761eb99117815eefb813c11b4cec714e8fe0",
  "nonce_hex": "f19d85ddce04731984eb5b16",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001168|2027-01-15T00:00:00Z|7dd5a72c59196ec3e30b500610cc676fa39f33fb71d9f12a7d2c9df6db2a7c20",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001168 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
