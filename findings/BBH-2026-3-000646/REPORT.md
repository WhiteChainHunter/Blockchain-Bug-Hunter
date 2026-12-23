# [BBH-2026-3-000646] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000646` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `44e3648a6a2e63db570ea44487d2f7831326e81623a4134135c4579b04df7c02` |
| **Plaintext Size** | `1489` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000646",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1489,
  "plaintext_sha256": "44e3648a6a2e63db570ea44487d2f7831326e81623a4134135c4579b04df7c02",
  "salt_hex": "1c2f28c94091040e152fb4de1f6edd649ff7aaa4190449ca116321a22a8703b2",
  "nonce_hex": "4e99aef10c098c786f5e1d48",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000646|2027-06-23T00:00:00Z|44e3648a6a2e63db570ea44487d2f7831326e81623a4134135c4579b04df7c02",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000646 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
