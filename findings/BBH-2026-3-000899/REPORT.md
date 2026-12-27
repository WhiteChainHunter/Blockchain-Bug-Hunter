# [BBH-2026-3-000899] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000899` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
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
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2271,
  "plaintext_sha256": "3cf9311635d36efe327bf5c8766aa324065406df89030ef994b300419a0bd51c",
  "salt_hex": "5e0619e1834e0b34ce5ee21fce8fd096b3b6da14b8b3becf046a5bc26eb85439",
  "nonce_hex": "17798ed24d5f82cae56aec93",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000899|2027-01-07T00:00:00Z|3cf9311635d36efe327bf5c8766aa324065406df89030ef994b300419a0bd51c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000899 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
