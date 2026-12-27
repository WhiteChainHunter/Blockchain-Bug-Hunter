# [BBH-2026-1-000879] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000879` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `ad9f2cc3a16bf032a65994fb77de023dcfa814dab2cbe551e6180b1ee2bc2380` |
| **Plaintext Size** | `3287` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000879",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3287,
  "plaintext_sha256": "ad9f2cc3a16bf032a65994fb77de023dcfa814dab2cbe551e6180b1ee2bc2380",
  "salt_hex": "fde6af430a1cecacdd878525ad29842861f9260137a5df758da5348f2cfed77e",
  "nonce_hex": "b3f34f10e5cd66ad2d4d3102",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000879|2027-01-07T00:00:00Z|ad9f2cc3a16bf032a65994fb77de023dcfa814dab2cbe551e6180b1ee2bc2380",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000879 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
