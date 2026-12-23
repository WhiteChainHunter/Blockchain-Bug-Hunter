# [BBH-2026-2-000805] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000805` |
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
| **Plaintext Commitment (`SHA-256`)** | `2c2529d7e437cbe4ca2268d19b852d7c3560791f09ed777d84696db0674e472b` |
| **Plaintext Size** | `2916` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000805",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2916,
  "plaintext_sha256": "2c2529d7e437cbe4ca2268d19b852d7c3560791f09ed777d84696db0674e472b",
  "salt_hex": "15b7c7912a57db32e494a3d934951c8004143a072896682329546a3c6679831b",
  "nonce_hex": "a51c151a060c68aad42fe62a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000805|2027-01-07T00:00:00Z|2c2529d7e437cbe4ca2268d19b852d7c3560791f09ed777d84696db0674e472b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000805 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
