# [BBH-2026-4-000914] S4 Info — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000914` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-27T05:51:31Z` -> Scheduled Unlock `2027-01-11`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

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
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1754,
  "plaintext_sha256": "68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d",
  "salt_hex": "0d85654b665e39e015adc71ff12d36b4cbd550aca002047629b5a84923d87f14",
  "nonce_hex": "3a13beb8ac225e25c753bcef",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000914|2027-01-11T00:00:00Z|68b75ec4d7b3d38a617587910c5ab9d800f94f987a175f41a446383fa5210f7d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000914 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
