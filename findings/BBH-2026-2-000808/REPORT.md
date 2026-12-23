# [BBH-2026-2-000808] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000808` |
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
| **Plaintext Commitment (`SHA-256`)** | `2a3bca37aa06c85c9d3474f2d391fece30c87d93cda532358578f92599d1af7d` |
| **Plaintext Size** | `2966` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000808",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2966,
  "plaintext_sha256": "2a3bca37aa06c85c9d3474f2d391fece30c87d93cda532358578f92599d1af7d",
  "salt_hex": "55b275c98d80d653f0b72f62835062b7a27185eb46c8821801c3a206754b8879",
  "nonce_hex": "939d7754ff6709a7be7ac986",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000808|2027-01-07T00:00:00Z|2a3bca37aa06c85c9d3474f2d391fece30c87d93cda532358578f92599d1af7d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000808 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
