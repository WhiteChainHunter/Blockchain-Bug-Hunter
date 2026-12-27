# [BBH-2026-2-000894] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000894` |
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
| **Plaintext Commitment (`SHA-256`)** | `24f10e0ec0bdc32e3793ac4e7798ca9a2abef1a22cc53499220758aeb56bec19` |
| **Plaintext Size** | `3025` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000894",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3025,
  "plaintext_sha256": "24f10e0ec0bdc32e3793ac4e7798ca9a2abef1a22cc53499220758aeb56bec19",
  "salt_hex": "88e10c5b89ecb5b5c47de0c9c01b2716524000d1918efad30abfb47167e4be3a",
  "nonce_hex": "cb87c018f29ac05b28a3acdc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000894|2027-01-07T00:00:00Z|24f10e0ec0bdc32e3793ac4e7798ca9a2abef1a22cc53499220758aeb56bec19",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000894 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
