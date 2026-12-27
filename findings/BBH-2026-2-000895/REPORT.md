# [BBH-2026-2-000895] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000895` |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 2929,
  "plaintext_sha256": "c298c55897657f37a71159e0923be8e8ac17eedcb215573d560c0c7488901931",
  "salt_hex": "7a74f4edeed079e5f5f0dcabaa2f41c0528846803f423c1e60664a554fbf5c4e",
  "nonce_hex": "3422d43985d5d7e850e98292",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000895|2027-02-28T00:00:00Z|c298c55897657f37a71159e0923be8e8ac17eedcb215573d560c0c7488901931",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000895 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
