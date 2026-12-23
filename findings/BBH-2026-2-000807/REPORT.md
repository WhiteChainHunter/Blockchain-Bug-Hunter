# [BBH-2026-2-000807] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000807` |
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
| **Plaintext Commitment (`SHA-256`)** | `9451d424b139e05403f434d10b4574d882be2cce7a8afd30cb09682abbc8e168` |
| **Plaintext Size** | `3054` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000807",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3054,
  "plaintext_sha256": "9451d424b139e05403f434d10b4574d882be2cce7a8afd30cb09682abbc8e168",
  "salt_hex": "88fbeb7ab535aa93f96ec29c741123a4b442f6c0622947c6a22613d675145509",
  "nonce_hex": "253a25a37b1093abe519f8fd",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000807|2027-01-07T00:00:00Z|9451d424b139e05403f434d10b4574d882be2cce7a8afd30cb09682abbc8e168",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000807 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
