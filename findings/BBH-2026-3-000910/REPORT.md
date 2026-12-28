# [BBH-2026-3-000910] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-31)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-31** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000910` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 35 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-01-31`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([PR #99](https://github.com/armaxcoincore/armax-coin/pull/99) · `64510e54`) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10` |
| **Plaintext Size** | `2296` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000910",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-01-31T00:00:00Z",
  "disclosure_window_days": 35,
  "plaintext_bytes": 2296,
  "plaintext_sha256": "c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10",
  "salt_hex": "bfd09b2b314d935700484f1a501642f7300347e43534f79c9aeb5994a5dbd8bf",
  "nonce_hex": "08dba84e2f96f290e1a61648",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000910|2027-01-31T00:00:00Z|c46857418be57cf1f11e5ca2182af92344abf967a29e9ef770a8cb54ffe28c10",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-31

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000910 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
