# [BBH-2026-3-000812] S3 Low — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000812` |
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
| **Plaintext Commitment (`SHA-256`)** | `b7ac7313932659599a129dc68b5a0e756c34fb314ca13bd387d27cf01676e8b2` |
| **Plaintext Size** | `2353` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000812",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2353,
  "plaintext_sha256": "b7ac7313932659599a129dc68b5a0e756c34fb314ca13bd387d27cf01676e8b2",
  "salt_hex": "c8b93490210f05c02f28d12e9f82f23f4bb7db81ed53cabc8326aa99969b6445",
  "nonce_hex": "5cd2cb7fb51a826dc7c04c67",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000812|2027-01-07T00:00:00Z|b7ac7313932659599a129dc68b5a0e756c34fb314ca13bd387d27cf01676e8b2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000812 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
