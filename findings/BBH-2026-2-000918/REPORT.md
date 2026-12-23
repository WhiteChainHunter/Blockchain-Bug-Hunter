# [BBH-2026-2-000918] S2 Medium — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000918` |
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
| **Plaintext Commitment (`SHA-256`)** | `f64ab624b241f08f6c9cc9a3bf80700664320979e911d14dc086800d72783dcb` |
| **Plaintext Size** | `5012` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000918",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5012,
  "plaintext_sha256": "f64ab624b241f08f6c9cc9a3bf80700664320979e911d14dc086800d72783dcb",
  "salt_hex": "25af974879fb7076f8372e1ae601ae48d30a9910f1a55ffaeb921d69c19a27ea",
  "nonce_hex": "e6847b674a206cb8cabb1736",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000918|2027-01-24T00:00:00Z|f64ab624b241f08f6c9cc9a3bf80700664320979e911d14dc086800d72783dcb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000918 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```
