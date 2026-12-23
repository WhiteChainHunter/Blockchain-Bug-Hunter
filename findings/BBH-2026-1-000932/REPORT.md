# [BBH-2026-1-000932] S1 High — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000932` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `4126ca09d169f21088730b7358670b31394b850bf62c7eda9fe996719c5c5092` |
| **Plaintext Size** | `5360` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000932",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5360,
  "plaintext_sha256": "4126ca09d169f21088730b7358670b31394b850bf62c7eda9fe996719c5c5092",
  "salt_hex": "4f04e34d4787a041ea2781ae788828eda4cc840ce263cb41135b65c366d1aa3d",
  "nonce_hex": "ddd23baaeec12aec33b7d1e5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000932|2027-01-24T00:00:00Z|4126ca09d169f21088730b7358670b31394b850bf62c7eda9fe996719c5c5092",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000932 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```
