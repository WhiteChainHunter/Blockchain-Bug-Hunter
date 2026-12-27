# [BBH-2026-2-000894] S2 Medium — Sealed (`POWM-2026` · Embargo Until 2027-02-28)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-02-28** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000894` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 67 days (extended by maintainer request; Sealed `2026-12-27T12:27:35Z` -> Scheduled Unlock `2027-02-28`) |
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
  "sealed_at": "2026-12-27T12:27:35Z",
  "unlock_after": "2027-02-28T00:00:00Z",
  "disclosure_window_days": 67,
  "plaintext_bytes": 3025,
  "plaintext_sha256": "24f10e0ec0bdc32e3793ac4e7798ca9a2abef1a22cc53499220758aeb56bec19",
  "salt_hex": "657e08d093bf29520d0b7a427f78d5e69a009250fbd6eaaf4a4faeb1e6589a61",
  "nonce_hex": "a60e3ca9e3db6ce767cbe5b4",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000894|2027-02-28T00:00:00Z|24f10e0ec0bdc32e3793ac4e7798ca9a2abef1a22cc53499220758aeb56bec19",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-02-28

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000894 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
