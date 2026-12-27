# [BBH-2026-2-000892] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000892` |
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
| **Plaintext Commitment (`SHA-256`)** | `752ecc32d864165b1217c265038623ea17e2af895b232e374076027203dce0ba` |
| **Plaintext Size** | `2709` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000892",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2709,
  "plaintext_sha256": "752ecc32d864165b1217c265038623ea17e2af895b232e374076027203dce0ba",
  "salt_hex": "1e5ef2ae9fbb60996e12b7ca77a96454c437afc1da08a305793265049b08c2b5",
  "nonce_hex": "92ee79acb4427cef26548103",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000892|2027-01-07T00:00:00Z|752ecc32d864165b1217c265038623ea17e2af895b232e374076027203dce0ba",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000892 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
