# [BBH-2026-1-000882] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000882` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` (partial remediation in [`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2a50849e4cc1f82a44a37a22a29ce5c17fd0d8eae7b4663d16c04f8882d7fe65` |
| **Plaintext Size** | `4805` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000882",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 4805,
  "plaintext_sha256": "2a50849e4cc1f82a44a37a22a29ce5c17fd0d8eae7b4663d16c04f8882d7fe65",
  "salt_hex": "235de3bb0b4e5220d6e40b66be469f923ac1d0c32e04e38bea90b1df40bdd338",
  "nonce_hex": "faf22487ab8eff006e8b20e3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000882|2027-02-28T00:00:00Z|2a50849e4cc1f82a44a37a22a29ce5c17fd0d8eae7b4663d16c04f8882d7fe65",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000882 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
