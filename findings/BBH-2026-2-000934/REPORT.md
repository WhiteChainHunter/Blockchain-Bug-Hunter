# [BBH-2026-2-000934] S2 Medium — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000934` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Quantus-Network/chain](https://github.com/Quantus-Network/chain) |
| **Pinned Commit** | `2415b81dff11033dbdaeef1a37e7a572cb58282c` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-23T17:04:58Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fc8ea0e4153b61d82b6f2abc7eb796c725ae6a1322933443f729c724683b5135` |
| **Plaintext Size** | `4056` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000934",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4056,
  "plaintext_sha256": "fc8ea0e4153b61d82b6f2abc7eb796c725ae6a1322933443f729c724683b5135",
  "salt_hex": "45dba0b75608eeb34c6e32a304e90e3c82c9849ae213285fcbc41c9526b7c409",
  "nonce_hex": "af98d9ce9371d68771ceda26",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000934|2027-01-24T00:00:00Z|fc8ea0e4153b61d82b6f2abc7eb796c725ae6a1322933443f729c724683b5135",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000934 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```
