# [BBH-2026-2-000891] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000891` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3100,
  "plaintext_sha256": "75dce0d212ca783dc971f716a511b9c43e08fdb1b87ccc8607ce721c98eba65f",
  "salt_hex": "c2f1cdbb7d7ac8873cc1fd2c4c6c25781d7cfc35217c578f11aaa95ef032957f",
  "nonce_hex": "7b717bf84ed68321622e4049",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000891|2027-02-28T00:00:00Z|75dce0d212ca783dc971f716a511b9c43e08fdb1b87ccc8607ce721c98eba65f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000891 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
