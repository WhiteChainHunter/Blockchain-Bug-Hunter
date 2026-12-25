# [BBH-2026-0-001139] S0 Critical — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001139` |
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
| **Plaintext Commitment (`SHA-256`)** | `f4b26b1d62302e5ce3ac740a4f78d2529dd9cbf745eddacebd9d250646e04381` |
| **Plaintext Size** | `2256` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001139",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2256,
  "plaintext_sha256": "f4b26b1d62302e5ce3ac740a4f78d2529dd9cbf745eddacebd9d250646e04381",
  "salt_hex": "e072ff990d4c5c5dfefdb176e2595dbdcc24cf2559acf64993bf15c8b8151a99",
  "nonce_hex": "732a01d2ebb612955d2514c5",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001139|2027-01-25T00:00:00Z|f4b26b1d62302e5ce3ac740a4f78d2529dd9cbf745eddacebd9d250646e04381",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001139 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
