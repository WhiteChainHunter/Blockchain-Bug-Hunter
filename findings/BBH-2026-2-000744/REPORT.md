# [BBH-2026-2-000744] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000744` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `aa33fab609bed6a2893de54e670ee227c015d078f7c9b6b42a1becec598df86b` |
| **Plaintext Size** | `1387` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000744",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1387,
  "plaintext_sha256": "aa33fab609bed6a2893de54e670ee227c015d078f7c9b6b42a1becec598df86b",
  "salt_hex": "fd162d6fac6a731c366776ee343696941274fae57625b3a49d1e1c1ba07c0e13",
  "nonce_hex": "e5f22b2a5748d95230f2b97d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000744|2027-01-07T00:00:00Z|aa33fab609bed6a2893de54e670ee227c015d078f7c9b6b42a1becec598df86b",
  "ciphertext_b64": "2yGmKlaZ4ndvSg3WU/iAlJPsc8ZdrqedEkT3fmsdkd+CEvxZTUgsBIOF2BFOYrkvlJ0Te+aS3i43HEp8zDpPpGNY3nnkKhtQEjs60NTKwbqRKOmEJqgdc3c+qcvU7yrpjWOFxXeExuKfTEJeIvu9B7woI//t9UTM0pqlmwo4Ouw4sXdIF7It4w2hONuXTxDO0sMevrwm8mvkHyXjdoEoGsiIJWOx3A6y3HoTjrKmsyH782XDCtv4DUEP7ej2amvkgHtBTkRVgvU4tSGrASPXioWAC4QRGI5d5jRaT+mEwU4cvXuvEy41YKPFOf29JfEGtgvfpkOmxEWWdzwdny4frF+4yA3CN65GsohoCJEwvIaMw2VzVqmz70JK1HzRZFikLn/J9DM3jUF7jssBYKIJd0kgVcO6G895VWkriRGh7zIbfPHJRtzgB7f/rxgAOdcrg916NDaoMKoykTAV66NtWR4dHrO0qSXEEW+W+BXpeSarN8+RIeNsSx+JlDaCiYo7S9sK0H8gBjfLKaTt1netGxi5mJP/LSoLFVO7ONVj2vsC8qaB8f9+WNcwyScLu0MWtpqWRyBUGlNtwzB0HXSHVGF3JpurCVlRuKOF3LclM/b/liavk5YaUGuGJYeuSzSEkv+RRV1/Tsz2BCEF+gauseTX/BHzDcdY1MMoN1hsE6Fa/uXAtCa/3oH6n5SHb3sDoG9g/MGgTGXfqIWJ5hAg1jBof4ab/5BUFrHPutSl4vey1DxUtc14xubraDGrSd6FkK1icfZdBcCsTKHwCUNLtmfP1E+l+Xz4drlDaox0SjFeK6SJP01aMK7uom9UakurJJKeDSfLfXto6uJNmkr5dIDKdL50QHqRjmKsohXMcJVoQw1LTEfvyePdsC/4THZkybTFRjT6x+z+7WVEJh2JyYL/RMKgP1Kwhw6bKCulmS7xrc1Tugwo4P4RlJVVU+V3dwhS6LDRet9GMGvxHPgzvoJGyufHeILqKEv3VMHm0rqyMjpJYmSh45P/D2WOS1CsCmedYvY8H9uUThI9zB99Mee6G3Bz6G9bQhl13GsNE+iarA1MGdckmp4f9h9MDdbytb2b2grUb50akFtMVRzJXLAKGESX9Ul9cDHRRrh+gruw3WckJ9jzzEGkR2gDx5M2c063buyxipQhfpQk3G70cW+meGTnCUnciGbBeo6vXlDpmWb6tLW8k8NLPIjudFuRs6cN82BOohGEzXDbl877QGp9M2qgyTgEbBREaDeleNE6Kj5CefF1D5TFFama6HLqphVCiJf08ibYmChxDQTLJy91UBEl6CibD3SK56TOmmRNjb7UolfPdtlp8c/gNoy5hEPhMqSzNq/SU+A/adO8QdhCt4xcCKTOLwf5Si/DIGrXS8VxZaDHwwtOC3XmVnZ8F3KR3HhbWCUH0IUv+oM8qEo+oJmzcQamvDTFnWuKaigNHJZ+5IVyKrJg4a62XuoXhBX77ShgOp/A7UWQyjk5IC1kFlEmzMLaYKzNG04Lffgfmv+chOXc4oA1qEZivFZpJwDs41PJOSPGI+CPdjeRKhDhGYZRegnKwNjdeiRjiZSIIDT/lnAONG1kGvy/ialzhm9jJXxw1u9fUSqDgGMV5QecQGfa9QTnXdKwGfQ6sC+6wcdMzGR7eZwC2QMmdbtOyiMXLObWOx+bdOVj6L6YNTvo/sDydjmpeXXthz3xrNUr2DkUEPyUlvQgH7DZgkFVjReRpV3bpPI5czZJcQrwY2YqwSfCI1Hknc/3xTzlP6NoWJ9Ocsl/ZtKyIAhkcrwoJRnSiVhDgeIkjdWyrMXzGdBUyyhO5qvktkPpV8I8r0Qqeh0OzxPOjFYBB/XnzRJ3kmU0jjMFKDUFAUM="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000744 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
