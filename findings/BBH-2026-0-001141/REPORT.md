# [BBH-2026-0-001141] S0 Critical — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001141` |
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
| **Plaintext Commitment (`SHA-256`)** | `fd5b464bd51d43a6e460fd17e1c2a7772f87e651ce783af1dcf61688421ebae0` |
| **Plaintext Size** | `2501` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001141",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2501,
  "plaintext_sha256": "fd5b464bd51d43a6e460fd17e1c2a7772f87e651ce783af1dcf61688421ebae0",
  "salt_hex": "2695d4c948dc3af7ebe19f644d9b39c7f770245d4b48e596029b2fe299abf7e2",
  "nonce_hex": "65a8af37742fd565bd0c20cb",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001141|2027-01-25T00:00:00Z|fd5b464bd51d43a6e460fd17e1c2a7772f87e651ce783af1dcf61688421ebae0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001141 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
