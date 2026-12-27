# [BBH-2026-2-000889] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000889` |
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
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3812,
  "plaintext_sha256": "c357a51cf932392ac9b24f7391b1232d36e907460db3245d4b2c6940b15b30cc",
  "salt_hex": "4206e1eaf512a5fda81d1322daa27604644b233910c37ae14e22b6e89caedc6f",
  "nonce_hex": "e88a2259ea506a85448fc5c7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000889|2027-01-07T00:00:00Z|c357a51cf932392ac9b24f7391b1232d36e907460db3245d4b2c6940b15b30cc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000889 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
