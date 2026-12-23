# [BBH-2026-2-000804] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000804` |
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
| **Plaintext Commitment (`SHA-256`)** | `85c62bda8d8cccd9ec05ab23fe1d30ee5e74acf81595295c292fa82eebbc475e` |
| **Plaintext Size** | `2425` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000804",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2425,
  "plaintext_sha256": "85c62bda8d8cccd9ec05ab23fe1d30ee5e74acf81595295c292fa82eebbc475e",
  "salt_hex": "6654f4db92136d90aeba65745a3ed66f9b6323b3d805d3eda067e9630bc2c639",
  "nonce_hex": "d9ef24aa186887b95577bc69",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000804|2027-01-07T00:00:00Z|85c62bda8d8cccd9ec05ab23fe1d30ee5e74acf81595295c292fa82eebbc475e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000804 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
