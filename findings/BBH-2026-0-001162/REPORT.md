# [BBH-2026-0-001162] S0 Critical — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001162` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `e5013c73a31646bd285a225001f48086b5c58f260cd600db366cf2a52b1d8659` |
| **Plaintext Size** | `3706` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001162",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3706,
  "plaintext_sha256": "e5013c73a31646bd285a225001f48086b5c58f260cd600db366cf2a52b1d8659",
  "salt_hex": "0d827feee6a0c5ea5b7c9aa6928b2357344dcbb8fe06d86e77e2c05ecd0cb038",
  "nonce_hex": "6b6a9b1b2ce1f2b1b3fb3679",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001162|2027-01-15T00:00:00Z|e5013c73a31646bd285a225001f48086b5c58f260cd600db366cf2a52b1d8659",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001162 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
