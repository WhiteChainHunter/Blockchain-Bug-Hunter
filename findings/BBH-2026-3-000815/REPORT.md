# [BBH-2026-3-000815] S3 Low — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000815` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `d2f88b3dde8a6fa24e1e9b55e1cef9709065d21c05e63e5a449ccee778431e3a` |
| **Plaintext Size** | `2143` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000815",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2143,
  "plaintext_sha256": "d2f88b3dde8a6fa24e1e9b55e1cef9709065d21c05e63e5a449ccee778431e3a",
  "salt_hex": "43c8010ee634eb1d0829b231a944bc489d484290a7fdd6f76fb5dbeb2b3423d1",
  "nonce_hex": "1b80d22aefb22b034227e2a7",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000815|2027-01-07T00:00:00Z|d2f88b3dde8a6fa24e1e9b55e1cef9709065d21c05e63e5a449ccee778431e3a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000815 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
