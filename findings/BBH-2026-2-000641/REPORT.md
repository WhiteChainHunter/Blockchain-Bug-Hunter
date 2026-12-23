# [BBH-2026-2-000641] S2 Medium — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000641` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `44c28131ddf6f615de5a1f1a9196bc727ad395b54fdb08965f6cbfead6e5e524` |
| **Plaintext Size** | `1924` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000641",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1924,
  "plaintext_sha256": "44c28131ddf6f615de5a1f1a9196bc727ad395b54fdb08965f6cbfead6e5e524",
  "salt_hex": "69cb3c4f7dd7e877359f9def8d059eeee4e79ee6982c76dc45665d4f8378fbc8",
  "nonce_hex": "1aa3d889469dbdb83e9a281b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000641|2027-06-23T00:00:00Z|44c28131ddf6f615de5a1f1a9196bc727ad395b54fdb08965f6cbfead6e5e524",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000641 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
