# [BBH-2026-3-001020] S3 Low — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001020` |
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
| **Plaintext Commitment (`SHA-256`)** | `d4b5a92d7246c7849e38f0482013366b12a195de9a9834a9a9ea99789be246a7` |
| **Plaintext Size** | `1181` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001020",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1181,
  "plaintext_sha256": "d4b5a92d7246c7849e38f0482013366b12a195de9a9834a9a9ea99789be246a7",
  "salt_hex": "749f1f3eb6f7858ac893c99f92dccd9e494c08bd77c0ae028482ce1c01d9b70a",
  "nonce_hex": "d70f0ad405056499b4302150",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001020|2027-01-24T00:00:00Z|d4b5a92d7246c7849e38f0482013366b12a195de9a9834a9a9ea99789be246a7",
  "ciphertext_b64": "4PKNrx4uxL61i1JK9JEbXZZb1OyJ54wIlKBe20mfLXPrU9viLyOdrAUJ9EfLcyhwdySNMFpIpC8BdFtYnInl5c1YyRRAWmveFZOjsXRi9Cz2OoNsQ4tA6Sh69S0pl41x8tJ2KqZMKOG/3tILgmvPkbwWd5lWuDSpesDDBI5TJxzUxVgSXTqUhzT0vASQKgA+Slmi6LzAWljdZSLODqxEj/r/n/K0FysDQnyI16NWPbrkMAnxrGbxF0vn8d38l6u6Y6XjqvEmJoDUpzbCvT4x5XM1+GLdLanPh4pjABswG9vJFd1meaptuwtBBJ6hZm27n/+ACCBqdc35D3bUSp+812k1rw2mxz46fN+1R3JV+p1f2330luyCxoGm6LB/39dLk3lfd1hNlP4pwLo3UWGbulrrQr296NRvEGV5kH2awBZ+VpNw+uZ3ibqy/E8lYFzKZTfvF8dcukLg9wTB3mPNRo1clP8LHsM+zBrq+kxECkHtRX3DneahpB7vPj/P2RiXeQW1x9Wgwlj6DJuNrG8Ihf1Q6Xo5bvSaNrRJhSKBQV/3vU1Ck9Eff8uPgGDFxzSywIRgaVEEaAY4XqxCU69hMJRtXnyZYVfhPC8djAlx4uRd6eJlyLdDkdLxliatISqU/uyge3UM8a8ul3i2wWiABuT2VdYs4AH4LgmAglswhXlG2nqsd8AZwiUxVBVzXmulxz4RG/CXO8RCRSFjxrQoi7pBT8x/jokjcvpOPPyRX/syeCFDvQQtMNLTbfAkp7yDwQqFQyX5ExaPLdz8lRR8hVWX9JMn74H9RgJj/ehS+Q0L5dkcQ5WpUgJc8h5cW4r8ehEp0bxv+O47HWynUMnQauF0KRpR+mdSWaQLFchAEy3CXmAclWtTOp/OslgO3YlWI2L5O0gjANQyyEDO5ImUj0QfE5rpYuJZITVfuz1BR/mFUbDM++nA5PjO1gujvqU5e4YWz42qwOskBCexHJZj+RobtqtLWEBD6J5i1NJ8gV4UEuqbUjunEYwj1PdmqvtR5p/t1rrthxpgHCGnXNNi4D2N8kiqjrpELpOyVmLKYK1YwD1szlG0oRlBt2nd6yK/E3JbwxR6/lsHaxXPP9bAkYCxWUyWAWeKDC+myyb9UCMuH60xQyj4VoANXG3kJLyMMiD17KEQHtsdwOeuE2sTDT2rhxCsE8XSFZ6pyUzNr9ZZKI9dOk6FInULdt8Uq7mjDi17ip/NVcWUIJofkmYMedupZHmdR/MDmauVKm4VoEPxC34/9E5160m0PrVV5HB+U3AyCGCNKthd1O8j6sC9osXSUraAeLwHjzuo2zU7v8Y8CoA6BnW1da+0EL9WK2CWqxi3TaOi0RvXsndOxssk+CzO5cDkkgnI0rBK2+P3RUvyACKj/MOUztYCUek7RXljEEtm5JZVefz+wQxrqARPRrFYH/qGE7fKdhqaOqzNY7SheluH9ndZ4SzWhsI9Ez27O7RbqyWzNhvMgOCDDs6kNqs7qTHNhv3i8BZ4prqKDjcx2yJ6ypCMIuZnDSU+47Jd8p+MQG5i7Dt9/l40KwZ1CQEmSJcFnH3MfQX3xF/A52KHoYVKoLeHAjy4Qt+A"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001020 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
