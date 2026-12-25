# [BBH-2026-4-001131] S4 Info — Sealed (`TDC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `tidecoin/tidecoin` (`main (AuxPoW/PQC)`, commit `e4d42b3791`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-001131` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `f27be14459b434d339bf1d17569c8015d6067a1e6f680148f8b29a61e1fb273c` |
| **Plaintext Size** | `2755` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-001131",
  "key_id": "TDC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8970c1e09cc468ff26e7b01a862ce16d1c8bd06dddb9a6c87898e2b30829f207",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:24Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2755,
  "plaintext_sha256": "f27be14459b434d339bf1d17569c8015d6067a1e6f680148f8b29a61e1fb273c",
  "salt_hex": "6753308ccd719a2d8574aaa231e6db9de0a612ed248e29a3ac3405e5acef6f8d",
  "nonce_hex": "6158a5d11993fa5abe3b97fb",
  "aad": "BBH-SEAL-v1|BBH-2026-4-001131|2027-01-25T00:00:00Z|f27be14459b434d339bf1d17569c8015d6067a1e6f680148f8b29a61e1fb273c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-001131 --key-hex <256-hex-char-TDC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TDC-2026 --key-hex <256-hex-char-TDC-2026-key> --write
```
