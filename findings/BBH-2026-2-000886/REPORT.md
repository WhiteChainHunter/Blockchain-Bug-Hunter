# [BBH-2026-2-000886] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000886` |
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
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2902,
  "plaintext_sha256": "7fa448481b03b6a583987ecb39d2211696fee0aed7be8de3b8bca566324a2135",
  "salt_hex": "69714a46b661edb937e10713fcfe315fb7a155b04237f962f8417a2f1d059d03",
  "nonce_hex": "4acc897c8be5c1be803a95e9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000886|2027-01-07T00:00:00Z|7fa448481b03b6a583987ecb39d2211696fee0aed7be8de3b8bca566324a2135",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000886 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
