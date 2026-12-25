# [BBH-2026-0-001138] S0 Critical — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001138` |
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
| **Plaintext Commitment (`SHA-256`)** | `016e882ceda79224e691f14e0b7cb29774b4188c4cc3d753853f466d0f4d707a` |
| **Plaintext Size** | `3902` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001138",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3902,
  "plaintext_sha256": "016e882ceda79224e691f14e0b7cb29774b4188c4cc3d753853f466d0f4d707a",
  "salt_hex": "21555a602d1459401b2b0e3c9c56b21acc784fc9bba49870714eacf80c3da219",
  "nonce_hex": "b3b4634a6e89d3fcb65c732d",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001138|2027-01-25T00:00:00Z|016e882ceda79224e691f14e0b7cb29774b4188c4cc3d753853f466d0f4d707a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001138 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
