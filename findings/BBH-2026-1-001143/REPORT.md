# [BBH-2026-1-001143] S1 High — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001143` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `40112138c2d39e98939d42be7eb59902505669ca49f361c9b930693d45588893` |
| **Plaintext Size** | `1754` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001143",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1754,
  "plaintext_sha256": "40112138c2d39e98939d42be7eb59902505669ca49f361c9b930693d45588893",
  "salt_hex": "fba8a41ccb9a21a78ea3d9944b815185cb7bd8ebaa70ed672424e824a275a3ff",
  "nonce_hex": "9b0d13e4fa7e6f225e79c18a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001143|2027-01-25T00:00:00Z|40112138c2d39e98939d42be7eb59902505669ca49f361c9b930693d45588893",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001143 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
