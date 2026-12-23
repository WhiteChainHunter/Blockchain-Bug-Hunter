# [BBH-2026-3-000404] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000404` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `47b0eddcc1f0e4391e22efc877197d7d1d34f394bab5e258cfe039d911772aee` |
| **Plaintext Size** | `1219` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000404",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1219,
  "plaintext_sha256": "47b0eddcc1f0e4391e22efc877197d7d1d34f394bab5e258cfe039d911772aee",
  "salt_hex": "6cd898413c9ff061688766061aeedf8f4c10540f409ba97987e9b99fde462f7c",
  "nonce_hex": "df1b4927137bd60848eff0b0",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000404|2027-06-23T00:00:00Z|47b0eddcc1f0e4391e22efc877197d7d1d34f394bab5e258cfe039d911772aee",
  "ciphertext_b64": "BeegUpPSnx0RnhilFzG0qvOtSZIutrU7rJNIHtwFa+DIet5aJlDKfEwZmpGmxcB48YsyKCG2dyjbsWCU5ZxWGUvRug77qhEOUHqHMW/k4zBT6TZ2qSgaB339fa073bl8Veszu1eG6eK5YL/fvuHQr6zFjTYHqwfEEaH8azJEnt9PfCRdtsHnmMh38t6kPRGQiMKOqimCWVHJTt3vJS6fQ+y0AehJy9zNBqfV9PYqqXFD04dn8Ocrm0+2xPAIMXNwZf6DgE8x+mijk3vYDsdkOH2mrf72NOzDz+vUS2BV0FlVueGmecQpxmTxx8AksrgqFbEVkK+asW9Z9i9lGX7eGBZLysb2fheGwASQOz46QCJecjygQatT+63k40JMii1F5YQW4iuUlr5v6JILQx35jbTm5/LrUWGOMl8lm8Bgio+bP+a/yVjyz9GcvqTcZmyRlpKO+Tsg94fZsO5pbOe1QHPxivy4Na0FBcz+8Qa7g3BiDAmorKy5qK/URTIMXm8TkAyyTB9d6/xk8x67XQPraiuGogg94PklAW+Xc5AqZjWhjhZ3kBQn0DnC4CVujS60VhrTJSLmPVIOaw+wuc0ee+dEWniyDu479y+mHsD3mqjkciI77R8PTOxPiFjUMWpxyOnIK6UAUbVmb/XbKNLZYEYzyXf9OL6uXmfxzVo7i7Ym53bUoViX9cdzBMa27W1Osw0UB33gE+IIFHAVBE9HLk4E/gbtn911s8oeryMYsXjY/oJSpQp7F8dN7ms0YaByy0EsusBiDpdh3+S3SvhtNCz/6zBcpuxvqXgeLmonKF6GAvNH1NdE4q6ksCVHInMLn9Wwb/8IP6n6ZfCd7eUUAfwPTrAfiaIEXbpi+xzuUznEV6v+3fe+ObxxcDm1uLiK7LvYLLy9OBhmJatBHgm+gTxtoYmPRfEXICA+MfI4x5+STzN69S47ZBhooRPwvfiWljePlH8c/ylZtv0SBs8O8ajPGQBCqKruhkZUWiQ7t2KLF9OWNHPAKWfhzKehN4b9LC4WfFMgicDwh1C5W/U09B0qHPS4l8epFljkR/7vwbrxTyarOCDnZSGpOiltsfFrNOHdFsV06VCexK2M8Z7kQ9S3ez3gOs9541ftOvFqnbqKmpDdf+Ot/g8bYxBjwTvvopLghQ24kYPDnfrFvv/4Vp6A7c0sYtkC6rlQtAqGWdEJ66ELen0hdLWFKixgoPFOxjUpGd4k00inBRr+CLDXhDtqdb/+FgK+nmweh9Kv8aVStZce4n7aNOfcGCwujCReyQxBDyiSWnW37Uk2UqV68C7GLcQZjUbhum69bzyhFao+0gh9onxdWPnnJOWxagiImA+osHVlJmcdkW47YPiQ02wern89VB4hGdolseuiaUxmj/3wuF1lQfwo+sY40hk9rtoy5gOLsjzLZkmNXQbQzj+odpmfqIP4vyDvBzvPRYno2KgXpJNNr23ikJjoyqrgg9YNj8JmyEnQcd75s5S/eJBHFipZoFFJ8HY9E3jk/qsf5JS0bWMIDOWpY5n762pg60TOA7roxEsI8VDq2KkmWDCm32YMq4yxSDNkA6YtKl23b041b4avGht2Adn7qIGayttX8MSY6GaEfrs7myvZZclh3kKynrDxvrQgibsmG855v1I="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000404 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
