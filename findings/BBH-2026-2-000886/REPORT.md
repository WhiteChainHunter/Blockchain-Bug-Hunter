# [BBH-2026-2-000886] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000886` |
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
| **Plaintext Commitment (`SHA-256`)** | `7fa448481b03b6a583987ecb39d2211696fee0aed7be8de3b8bca566324a2135` |
| **Plaintext Size** | `2902` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000886",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2902,
  "plaintext_sha256": "7fa448481b03b6a583987ecb39d2211696fee0aed7be8de3b8bca566324a2135",
  "salt_hex": "c435759640f99f5ebfd94adcc048de64329dec7a952f3cb57ebc79fb548f67fb",
  "nonce_hex": "4f22c20dd07698217899d99f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000886|2027-02-28T00:00:00Z|7fa448481b03b6a583987ecb39d2211696fee0aed7be8de3b8bca566324a2135",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000886 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
