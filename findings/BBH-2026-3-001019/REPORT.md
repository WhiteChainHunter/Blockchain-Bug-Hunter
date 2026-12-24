# [BBH-2026-3-001019] S3 Low — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001019` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9dcd98b026024c041bdb167e24adc982e5b72db2a999f6dcd7b123457a150eb7` |
| **Plaintext Size** | `1411` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001019",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1411,
  "plaintext_sha256": "9dcd98b026024c041bdb167e24adc982e5b72db2a999f6dcd7b123457a150eb7",
  "salt_hex": "44b7d5423ca14077c468b809a942f91e4f951b855f995b0db0df08e2df221872",
  "nonce_hex": "4b83c61aff432837f4462d71",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001019|2027-01-24T00:00:00Z|9dcd98b026024c041bdb167e24adc982e5b72db2a999f6dcd7b123457a150eb7",
  "ciphertext_b64": "JVggLN9T1CzzKe0nEuSGIVCMe8LqRMEd8qeSQM4itzZ9bPNtSrv/xCG7uT5G3iks6ViOifcBQfTs7iPnFAbV2pHF26AuMe+SQ0M7CrprzUc8H35YkRcxEBNkDo5EVSJ4p7ZcF/uSMq6sPkO//Nl0ut7IC8yZKgPEIF2DN7YT5xgU2VLqccsrhZ1KhZAz56mEf1CQJp0Uq9APK54Kfv9oa5mOQPk7yvH0XVJQYamqjGHKg8uXwEAYSlSZAuZP9kQ8dVK+yn9nek9uH8EYOvaHXh6Sr8AHUREfBO7D3Hf3M80nwPcPBI0PFSM0FSqa2EXSWKqXnw/Xhj96JMuAG+Sy+tCAIq1EzfwLzUyBG5I2I11bbiMvuMLxfGymNS9Fk/QsV9WPeLx24QNLMCVvG7ZDwPgsid5yWDenRmyKbZ1tvXvEvAAhAG+D533izv5bfaOpqQt1Xj4F97H/PaoantPx1HCZOtDQjGsQbi56XB/XPQofrQZMS1Nbz5WqXXDOne8LiX6/2LVTmyTbaCp5TFH6J8Fjp9UZ+RjCmEzDG2hs0mXqjBRkHWb6t4aLldQOlE1JBr4/qjv4m5g8IX78i6E3H7IGs8HcYL+j/lce6eTPweNmv51GSvqLd2NrdG6nPvbX5k0VpKWvvhVJT+AgLGVN7YyBuGtdEwaBIinSVO+HTEbkUVoo/YzCqh5W0ds9l9yxMezAsCLsAMc7p0Lrh9rnNxYBZMsQlG7m4hhSCzp/ePjx9S+DKinIHmRC3jijwksl/gIP8KckaLjLhuDWpHqeJblBOruvPmZ/gioyFb4MzFLEL5TjuvmzYcyUQ1z1gnn1UCknaTaD7DI1/k4BMyZK5CI53lSMmJG1+gRHYI9QOBZmjxyrbYWmP4XFo1Csvjm5gzJtw6ZBsmeCeD3ad5bKwv/N1GzLOHiOdCbLySEB03LNb5dZbb90KAlIPcxL938T1PgdA81GYEjjVqiL3cOvGa5OXWmfUJWtmz5qSmMgqBe5/e8GY6oeEzGx3T8bgAPD3sC6SdwXvLVzZX+PWkkviwyqaG9kJZmHHPrmd1dVaR78ZAFC7RRI5Zemwv7mv8B11fE9RV7hqzE2GnOcqlh8L6EYEVMp0MCBoVwpmFiZzJbq1bnt4iu3T/BCNmva3OQBncfJg4EbygIvvcIrQ0frHlHQtuy65UUMEHwYL26v/12xbAAfW5sxYsWkRpV5yp6+f0mN1dY4f7swHecLayf1fgzyYWD57qAO0MFvKER5j1ld4kmoNN6jKddbmKlkWtfRUDwVNdgIAA1FfDRc3nOJn8Nu71vSiK7+yFgLqyWpBZwqqlm70fGrfzhRHE0sz3f9T+Jhznjwfl5UaPv2MRW2FJ0lD9sPMqNDiy+kSJQifIKMh6tAxnEzNxFp222o+Nk2GeFAgc4LLmF8SSbFIkxfey+PpEaop0bMnpM8ffOj8Skjn6dJL6kZpgkm9MnUHmgpNIf0OPa9nfZN9zcmqvGuFYBNWDw6zXDHlvMgLCO1e/T16a8h2Zch690D86gucqx+2aik/ldaFEWNIyslvwJEuHI+X1Y0BX9YUvbcwmjfkWcvEvCJx6pIoQ4SO6n2ajZST7Vu2WXDAx1ls6YVaKNj0E+vvBQnzLtPCERVpBiC/KtrNXIq4pt8XPAAhD7g3ug7NCN1Ck3p3RZZUCIvH5tqgGm+ErQQOpwbxxXaKEERPu5MfMHZedcc5plgTuyt9zB9HvgRN/QwKZ+FhG6Rgt5vsRX/CNCdzGJntZlofvBqFz1zox02JfHexzqVIRbGKfx4GZpAR2rsSjwabYlECJh96ghBBRR6CACcxZNFKsLZKz3nVHweABXe/F1/er8Hufcu6j1WWNW8PE1p7Z//qcV6063Nas2XOjDpY4kRIufhDerd9Vg="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001019 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
