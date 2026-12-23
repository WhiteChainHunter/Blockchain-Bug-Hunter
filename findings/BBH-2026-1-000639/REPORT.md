# [BBH-2026-1-000639] S1 High — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000639` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `e03030734f6293a8c0d6633773f75b285ce64140d0caffd5fc2f4e64e924ca8e` |
| **Plaintext Size** | `2857` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000639",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2857,
  "plaintext_sha256": "e03030734f6293a8c0d6633773f75b285ce64140d0caffd5fc2f4e64e924ca8e",
  "salt_hex": "1b96a656f9402e52bffb152b1099474cae5e9b32306fbc48c90e7b95bda0a5d8",
  "nonce_hex": "f9f84c455f0ea276e2e4784d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000639|2027-06-23T00:00:00Z|e03030734f6293a8c0d6633773f75b285ce64140d0caffd5fc2f4e64e924ca8e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000639 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
