# [BBH-2026-2-000810] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000810` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `RIME-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b7945f5b9e17a1314cd11606c766475b6c8b6d5e65e80b791affcffee51f1c3e` |
| **Plaintext Size** | `2570` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000810",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2570,
  "plaintext_sha256": "b7945f5b9e17a1314cd11606c766475b6c8b6d5e65e80b791affcffee51f1c3e",
  "salt_hex": "e21a87a4075662b4afa95ac6858cb611bb2f15a46ada451b79c741d8295db61c",
  "nonce_hex": "9c7372f67f6eb02c7054cc02",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000810|2027-01-07T00:00:00Z|b7945f5b9e17a1314cd11606c766475b6c8b6d5e65e80b791affcffee51f1c3e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000810 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
