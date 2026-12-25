# [BBH-2026-3-001129] S3 Low — Sealed (`TDC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `tidecoin/tidecoin` (`main (AuxPoW/PQC)`, commit `e4d42b3791`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001129` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [tidecoin/tidecoin](https://github.com/tidecoin/tidecoin) |
| **Pinned Commit** | `e4d42b37913c7cfc89e507130724e90dff466328` (`main (AuxPoW/PQC)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:24Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TDC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5e150bff0de6fa8a80898220281a21481b221622e4f7a338f70739be218f0d26` |
| **Plaintext Size** | `1951` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001129",
  "key_id": "TDC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:24Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1951,
  "plaintext_sha256": "5e150bff0de6fa8a80898220281a21481b221622e4f7a338f70739be218f0d26",
  "salt_hex": "17b8b884c3a083e57a9931662706b267c1ca5fed3938686428558497172b9b9a",
  "nonce_hex": "fd1d8c270d177d717498be47",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001129|2027-01-25T00:00:00Z|5e150bff0de6fa8a80898220281a21481b221622e4f7a338f70739be218f0d26",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001129 --key-hex <256-hex-char-TDC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
