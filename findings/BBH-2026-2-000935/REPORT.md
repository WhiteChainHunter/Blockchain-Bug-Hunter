# [BBH-2026-2-000935] S2 Medium — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000935` |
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
| **Plaintext Commitment (`SHA-256`)** | `c76347903c557742da17343c460b0a5b04d60c4a4010705383b92336c505058f` |
| **Plaintext Size** | `5429` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000935",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5429,
  "plaintext_sha256": "c76347903c557742da17343c460b0a5b04d60c4a4010705383b92336c505058f",
  "salt_hex": "231c520ee78488169aa9eb81b66b0e9632b6422d9b1bebea5fe4bd6ff80d1aa7",
  "nonce_hex": "b10baa4b4395ca4369341b88",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000935|2027-01-24T00:00:00Z|c76347903c557742da17343c460b0a5b04d60c4a4010705383b92336c505058f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000935 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```
