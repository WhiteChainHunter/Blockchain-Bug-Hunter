# [BBH-2026-2-000892] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000892` |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2709,
  "plaintext_sha256": "752ecc32d864165b1217c265038623ea17e2af895b232e374076027203dce0ba",
  "salt_hex": "8c0ac1458a6e383a60afa471eff86532c87e3843b22eede44c049703e1164f2f",
  "nonce_hex": "c56384fbd44a1a2d0fb0ff1b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000892|2027-02-28T00:00:00Z|752ecc32d864165b1217c265038623ea17e2af895b232e374076027203dce0ba",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000892 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
