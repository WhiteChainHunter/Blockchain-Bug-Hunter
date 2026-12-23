# [BBH-2026-1-000801] S1 High — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000801` |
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
| **Plaintext Commitment (`SHA-256`)** | `9e00664299b44069582da21c96c79da6626cd6da20e759d44ebb8526d98c381a` |
| **Plaintext Size** | `3247` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000801",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3247,
  "plaintext_sha256": "9e00664299b44069582da21c96c79da6626cd6da20e759d44ebb8526d98c381a",
  "salt_hex": "3ca9e6e28c03e2b0564d5a7f2daa4c301c39b91bca5da3afc1c8d7f9aa3fde2c",
  "nonce_hex": "f7f8cf767cfbeddc51577297",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000801|2027-01-07T00:00:00Z|9e00664299b44069582da21c96c79da6626cd6da20e759d44ebb8526d98c381a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000801 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
