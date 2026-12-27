# [BBH-2026-2-000895] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000895` |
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
| **Plaintext Commitment (`SHA-256`)** | `c298c55897657f37a71159e0923be8e8ac17eedcb215573d560c0c7488901931` |
| **Plaintext Size** | `2929` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000895",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2929,
  "plaintext_sha256": "c298c55897657f37a71159e0923be8e8ac17eedcb215573d560c0c7488901931",
  "salt_hex": "2b88df98967462a24bc25061fffc02005794dfa2d3ff1c406639834ab80989a4",
  "nonce_hex": "f1502bfa81d744676179e8bc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000895|2027-01-07T00:00:00Z|c298c55897657f37a71159e0923be8e8ac17eedcb215573d560c0c7488901931",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000895 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
