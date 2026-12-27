# [BBH-2026-4-000914] S4 Info — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000914` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d` |
| **Plaintext Size** | `1754` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000914",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 1754,
  "plaintext_sha256": "68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d",
  "salt_hex": "375ac9a5a4130ead259483345d0b4f9fd5e34d485be9c122bc3bfa8db92f445e",
  "nonce_hex": "bc601d90fcd2c971ffe64e29",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000914|2027-01-31T00:00:00Z|68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000914 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
