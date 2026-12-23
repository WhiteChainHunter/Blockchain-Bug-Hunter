# [BBH-2026-2-000640] S2 Medium — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000640` |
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
| **Plaintext Commitment (`SHA-256`)** | `dd017b418731c4bd0c884f8fea8ae474a5d47efb0c7ca2d29723d9107114c808` |
| **Plaintext Size** | `3077` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000640",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3077,
  "plaintext_sha256": "dd017b418731c4bd0c884f8fea8ae474a5d47efb0c7ca2d29723d9107114c808",
  "salt_hex": "3908b84b257b823c776021589ba7652ae4bc4da6ee43526c5c9c28e3c6d72922",
  "nonce_hex": "dd80173c57e0a0eaaecc12e5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000640|2027-06-23T00:00:00Z|dd017b418731c4bd0c884f8fea8ae474a5d47efb0c7ca2d29723d9107114c808",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000640 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
