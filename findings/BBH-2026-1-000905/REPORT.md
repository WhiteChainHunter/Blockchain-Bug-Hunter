# [BBH-2026-1-000905] S1 High — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000905` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [armaxcore/armaxcoin](https://github.com/armaxcore/armaxcoin) |
| **Pinned Commit** | `926fc8ccc6b1ff559f78d3bd23e2f65afe93c436` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:21Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([armaxcore/armaxcoin#3](https://github.com/armaxcore/armaxcoin/issues/3); PVR disabled on target repo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d1f9da3bb40e982cd993d42a4fbda5fbab67d6c16d9467f0ebfa48251103211a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3` |
| **Plaintext Size** | `2866` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000905",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2866,
  "plaintext_sha256": "915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3",
  "salt_hex": "9d2ca5a9e9acd94e63b77bd29c30128f0ee06aef50e590e169051ca896f4f1a8",
  "nonce_hex": "538cda20f816fffd29f6c8fe",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000905|2027-01-07T00:00:00Z|915579dfe6336d4787a8588997c82420d1c638eb41ec1ad9dbe1d980fe0bc5b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000905 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
