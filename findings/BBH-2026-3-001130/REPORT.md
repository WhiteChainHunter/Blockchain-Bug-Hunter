# [BBH-2026-3-001130] S3 Low — Sealed (`TDC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `tidecoin/tidecoin` (`main (AuxPoW/PQC)`, commit `e4d42b3791`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001130` |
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
| **Plaintext Commitment (`SHA-256`)** | `6c0141c7b6cffabcc32152a93ff9bc0b70adfcf43ad0651179af6a4f26221028` |
| **Plaintext Size** | `2200` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001130",
  "key_id": "TDC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:24Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2200,
  "plaintext_sha256": "6c0141c7b6cffabcc32152a93ff9bc0b70adfcf43ad0651179af6a4f26221028",
  "salt_hex": "778533413d3cf566fb38ab896bcca70dbade0c9b2fe2f26dab610f8365ad56a6",
  "nonce_hex": "42b0f439b70180add2c1f58b",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001130|2027-01-25T00:00:00Z|6c0141c7b6cffabcc32152a93ff9bc0b70adfcf43ad0651179af6a4f26221028",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001130 --key-hex <256-hex-char-TDC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
