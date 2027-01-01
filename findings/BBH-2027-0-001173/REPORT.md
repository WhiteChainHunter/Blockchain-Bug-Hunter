# [BBH-2027-0-001173] S0 Critical — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-0-001173` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [btxchain/btx](https://github.com/btxchain/btx) |
| **Pinned Commit** | `e03d47993a3b3e38a37db5a40d70c6adff0cb41a` (`v0.34.20`) |
| **Embargo Window** | 7 days (Sealed `2027-01-01T14:55:43Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (delivered `2027-01-01`; Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTX-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `65c0ad4ec2e82099f6be4a80ba116ed8a251d90553b6f93a66dd3c9fb266b634` |
| **Plaintext Size** | `4626` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-0-001173",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4626,
  "plaintext_sha256": "65c0ad4ec2e82099f6be4a80ba116ed8a251d90553b6f93a66dd3c9fb266b634",
  "salt_hex": "a232c13f4d6c9b67e170eef302fb7aca4a65dd458545cf01ecfdf4e85a8d9d6b",
  "nonce_hex": "3b93dc1f71e986523b0313a7",
  "aad": "BBH-SEAL-v1|BBH-2027-0-001173|2027-01-08T00:00:00Z|65c0ad4ec2e82099f6be4a80ba116ed8a251d90553b6f93a66dd3c9fb266b634",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-0-001173 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
