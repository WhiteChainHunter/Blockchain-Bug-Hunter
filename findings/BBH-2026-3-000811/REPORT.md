# [BBH-2026-3-000811] S3 Low — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000811` |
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
| **Plaintext Commitment (`SHA-256`)** | `df4b8aad2eb0dacc0dc6c40541cd5cc85d6233b43d6231f1a93627130b04ff8b` |
| **Plaintext Size** | `1521` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000811",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1521,
  "plaintext_sha256": "df4b8aad2eb0dacc0dc6c40541cd5cc85d6233b43d6231f1a93627130b04ff8b",
  "salt_hex": "5290c7d719abedb859ebf9cab27a145e38ce1d68671153f44f16c4e7aea87285",
  "nonce_hex": "f1770f045785ef3be78ba003",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000811|2027-01-07T00:00:00Z|df4b8aad2eb0dacc0dc6c40541cd5cc85d6233b43d6231f1a93627130b04ff8b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000811 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
