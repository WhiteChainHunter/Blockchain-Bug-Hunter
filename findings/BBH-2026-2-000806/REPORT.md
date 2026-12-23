# [BBH-2026-2-000806] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000806` |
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
| **Plaintext Commitment (`SHA-256`)** | `9ec34e188b0e8db329e18d4e4ff2b8b872656ff51a5c08d89be24b4dd8888a6b` |
| **Plaintext Size** | `2127` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000806",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2127,
  "plaintext_sha256": "9ec34e188b0e8db329e18d4e4ff2b8b872656ff51a5c08d89be24b4dd8888a6b",
  "salt_hex": "3c4dc1d7a5aa35851f5f7bd90c4415fa6c7a133e600dfb7428b1335400c66dec",
  "nonce_hex": "99265aeb5cecb27f43c87600",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000806|2027-01-07T00:00:00Z|9ec34e188b0e8db329e18d4e4ff2b8b872656ff51a5c08d89be24b4dd8888a6b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000806 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
