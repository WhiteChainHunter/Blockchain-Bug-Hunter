# [BBH-2026-0-001140] S0 Critical — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001140` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [HathorNetwork/hathor-core](https://github.com/HathorNetwork/hathor-core) |
| **Pinned Commit** | `4c66c73c428fd30fc354223f8f2ed316d6af311e` (`master (Nano Contracts / OCB)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:29Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `HTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `eec426574175f9db451351c6b6957c71b9de408b7d0cfafe7da0f150832ae63a` |
| **Plaintext Size** | `2425` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001140",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2425,
  "plaintext_sha256": "eec426574175f9db451351c6b6957c71b9de408b7d0cfafe7da0f150832ae63a",
  "salt_hex": "90f634c46b88b4aa0785cb95d1abccd9b73eb2b8cf17de7e04d9c4f8deba3282",
  "nonce_hex": "0476e89059aa0dd474dd1c4b",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001140|2027-01-25T00:00:00Z|eec426574175f9db451351c6b6957c71b9de408b7d0cfafe7da0f150832ae63a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001140 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
