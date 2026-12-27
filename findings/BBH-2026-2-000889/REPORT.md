# [BBH-2026-2-000889] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000889` |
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
| **Plaintext Commitment (`SHA-256`)** | `c357a51cf932392ac9b24f7391b1232d36e907460db3245d4b2c6940b15b30cc` |
| **Plaintext Size** | `3812` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000889",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3812,
  "plaintext_sha256": "c357a51cf932392ac9b24f7391b1232d36e907460db3245d4b2c6940b15b30cc",
  "salt_hex": "a259529341e6087f18713e213ee1ea449c1144cb3687c0ca013341b709eefe59",
  "nonce_hex": "ae079277aeb968f6a1914891",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000889|2027-02-28T00:00:00Z|c357a51cf932392ac9b24f7391b1232d36e907460db3245d4b2c6940b15b30cc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000889 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
