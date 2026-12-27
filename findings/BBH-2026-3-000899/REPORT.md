# [BBH-2026-3-000899] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000899` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3cf9311635d36efe327bf5c8766aa324065406df89030ef994b300419a0bd51c` |
| **Plaintext Size** | `2271` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000899",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2271,
  "plaintext_sha256": "3cf9311635d36efe327bf5c8766aa324065406df89030ef994b300419a0bd51c",
  "salt_hex": "9a7c110e53545e716863d23b2b70ad60616b2daa29fe0c175dab0c1c01ffab4a",
  "nonce_hex": "a4d33ed4c04fc19d725922c5",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000899|2027-02-28T00:00:00Z|3cf9311635d36efe327bf5c8766aa324065406df89030ef994b300419a0bd51c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000899 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
