# [BBH-2026-2-000887] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000887` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8401529d044ab31b9e0b0f887dfba34560dead653fdee643dea2fd6f8e68da65` |
| **Plaintext Size** | `3037` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000887",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3037,
  "plaintext_sha256": "8401529d044ab31b9e0b0f887dfba34560dead653fdee643dea2fd6f8e68da65",
  "salt_hex": "5b236d3f412f9035a372f5dd335d28ac7154b815587367d4d98a7571076a03cc",
  "nonce_hex": "976eb9b989e6300dbceca1ab",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000887|2027-01-07T00:00:00Z|8401529d044ab31b9e0b0f887dfba34560dead653fdee643dea2fd6f8e68da65",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000887 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
