# [BBH-2026-2-000907] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000907` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345` |
| **Plaintext Size** | `2921` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000907",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2921,
  "plaintext_sha256": "b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345",
  "salt_hex": "d6d1f81ae98caa301a4de2cebe8b81fb2d0ea8f9548f98909ccfe635744ceee3",
  "nonce_hex": "15d3358070330e40eab4b83f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000907|2027-01-11T00:00:00Z|b2fc59a8671e8346ea560a0a9cab4bb49e3f886f5683d89ceaf5ffba48edc345",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000907 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
