# [BBH-2026-3-000911] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000911` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c` |
| **Plaintext Size** | `2312` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000911",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2312,
  "plaintext_sha256": "a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c",
  "salt_hex": "e6a412af6003f4f0693e2f9664af6178382681c2822c5f5d3a62d1770b7ec191",
  "nonce_hex": "14d97eb817019a5dfaf3cf13",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000911|2027-01-31T00:00:00Z|a23a99d0e9a1b7666a3b8d96e2dd8f8778d824d8f0ad741654228cd41ef2112c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000911 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
