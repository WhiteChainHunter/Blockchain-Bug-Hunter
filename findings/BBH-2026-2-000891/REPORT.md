# [BBH-2026-2-000891] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000891` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `75dce0d212ca783dc971f716a511b9c43e08fdb1b87ccc8607ce721c98eba65f` |
| **Plaintext Size** | `3100` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000891",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3100,
  "plaintext_sha256": "75dce0d212ca783dc971f716a511b9c43e08fdb1b87ccc8607ce721c98eba65f",
  "salt_hex": "225a5cdc6ea490f28cd5dd3b42b13e1de828afa47e9d2f21db4cef041596d633",
  "nonce_hex": "ba6300b2b31be75d465aaa1e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000891|2027-01-07T00:00:00Z|75dce0d212ca783dc971f716a511b9c43e08fdb1b87ccc8607ce721c98eba65f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000891 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
