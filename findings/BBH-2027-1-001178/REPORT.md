# [BBH-2027-1-001178] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001178` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `059c2c0a54093c84919b078379a4f436048fa94e9bb27b93e8f2da67b7f4d45c` |
| **Plaintext Size** | `3858` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001178",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3858,
  "plaintext_sha256": "059c2c0a54093c84919b078379a4f436048fa94e9bb27b93e8f2da67b7f4d45c",
  "salt_hex": "ec099d831559235f3768639b74e15e8becf395d87281e9cd5fb5428270b64afa",
  "nonce_hex": "3c2310549703489ecd9c3d25",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001178|2027-01-08T00:00:00Z|059c2c0a54093c84919b078379a4f436048fa94e9bb27b93e8f2da67b7f4d45c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001178 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```
