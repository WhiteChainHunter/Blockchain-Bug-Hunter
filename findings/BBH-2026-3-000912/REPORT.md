# [BBH-2026-3-000912] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000912` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86` |
| **Plaintext Size** | `2328` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000912",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2328,
  "plaintext_sha256": "4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86",
  "salt_hex": "78d2f559d3de0b7cfb936e66db2f65b0468455aa82d21d6e94ccfde3fa9fe9c4",
  "nonce_hex": "daf7cafa4f36f1df798e2b67",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000912|2027-01-07T00:00:00Z|4bcec7e9f7ed7ed62620c278927363c0aa9b3ac6fe68d47f76c01a52163f8f86",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000912 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
