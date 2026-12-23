# [BBH-2026-1-000800] S1 High — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000800` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `3fc7d9dadcdab04fe4e84c871bdd20a6f861cb23878221d5faa9d908cb5570f1` |
| **Plaintext Size** | `3021` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000800",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3021,
  "plaintext_sha256": "3fc7d9dadcdab04fe4e84c871bdd20a6f861cb23878221d5faa9d908cb5570f1",
  "salt_hex": "ca1971a9354b1d0aeed82c65f64b2d252e0fee701c6c1ebb82a0a6b4a3b105c0",
  "nonce_hex": "78cb62af3efd7f95c3f48867",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000800|2027-01-07T00:00:00Z|3fc7d9dadcdab04fe4e84c871bdd20a6f861cb23878221d5faa9d908cb5570f1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000800 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
