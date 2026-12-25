# [BBH-2026-2-001128] S2 Medium — Sealed (`TDC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tidecoin/tidecoin` (`main (AuxPoW/PQC)`, commit `e4d42b3791`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001128` |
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
| **Plaintext Commitment (`SHA-256`)** | `2a404ae779157f6aac217d770ba7e56c447fa6ece7c33ad80704c1c8892faa42` |
| **Plaintext Size** | `1721` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001128",
  "key_id": "TDC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:24Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1721,
  "plaintext_sha256": "2a404ae779157f6aac217d770ba7e56c447fa6ece7c33ad80704c1c8892faa42",
  "salt_hex": "8ffb9a2f2e0ddcf813d53f93fba1119d651c4eef9afedd3de75e31b9bf7ad14d",
  "nonce_hex": "2fdd07e8b3f95935ac5c96b0",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001128|2027-01-25T00:00:00Z|2a404ae779157f6aac217d770ba7e56c447fa6ece7c33ad80704c1c8892faa42",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001128 --key-hex <256-hex-char-TDC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
