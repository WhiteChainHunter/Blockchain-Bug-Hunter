# [BBH-2026-3-000648] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000648` |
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
| **Plaintext Commitment (`SHA-256`)** | `22b261980a2976c5a58122fd111220c50b22d532b575fd032cd351645cf198ce` |
| **Plaintext Size** | `1608` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000648",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1608,
  "plaintext_sha256": "22b261980a2976c5a58122fd111220c50b22d532b575fd032cd351645cf198ce",
  "salt_hex": "3adb80dadbf692a083be89e676fd1be6058400feb742659428335353803b86f3",
  "nonce_hex": "b28a55c5ab08d99a88f8285c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000648|2027-06-23T00:00:00Z|22b261980a2976c5a58122fd111220c50b22d532b575fd032cd351645cf198ce",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000648 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
