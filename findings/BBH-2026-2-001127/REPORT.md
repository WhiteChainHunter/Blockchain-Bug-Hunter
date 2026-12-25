# [BBH-2026-2-001127] S2 Medium — Sealed (`TDC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tidecoin/tidecoin` (`main (AuxPoW/PQC)`, commit `e4d42b3791`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001127` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `942207bcb1da50fe7cc5413be90eb53abdc3cc41caa98c4a3669554aa1fa516e` |
| **Plaintext Size** | `2295` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001127",
  "key_id": "TDC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:24Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2295,
  "plaintext_sha256": "942207bcb1da50fe7cc5413be90eb53abdc3cc41caa98c4a3669554aa1fa516e",
  "salt_hex": "df31996c9d5bae8db3d19baeab9b8b12c04fd1bc06fd30a4977b9d6dc48d3365",
  "nonce_hex": "fe5af088d5b50ce049e9f620",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001127|2027-01-25T00:00:00Z|942207bcb1da50fe7cc5413be90eb53abdc3cc41caa98c4a3669554aa1fa516e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001127 --key-hex <256-hex-char-TDC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
