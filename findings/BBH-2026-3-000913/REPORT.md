# [BBH-2026-3-000913] S3 Low — Sealed (`ARMX-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `armaxcore/armaxcoin` (`main`, commit `926fc8ccc6`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000913` |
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
| **Plaintext Commitment (`SHA-256`)** | `0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c` |
| **Plaintext Size** | `2700` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000913",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:21Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2700,
  "plaintext_sha256": "0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c",
  "salt_hex": "347c8c91b68f950b84f3d8a5660ef1e75cf13be4c1b15f29c1af0ecaa51eabe3",
  "nonce_hex": "47b4305d375e70eabc799547",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000913|2027-01-07T00:00:00Z|0cd91c4efc460d48854de6f10da04756f954b01b92d5fcab21989e9f6bf2c21c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000913 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
