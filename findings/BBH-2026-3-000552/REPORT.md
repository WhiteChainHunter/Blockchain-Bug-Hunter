# [BBH-2026-3-000552] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000552` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `faa59d965ddfd14e34fa32fa908776c0017684d4666360e483a0e7c3d622f678` |
| **Plaintext Size** | `1289` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000552",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1289,
  "plaintext_sha256": "faa59d965ddfd14e34fa32fa908776c0017684d4666360e483a0e7c3d622f678",
  "salt_hex": "28271f542714de5d5e4fd1af464240573de7ad8704c2f4b8415a434a0d18ec00",
  "nonce_hex": "b164f2854775bd34144c4bd8",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000552|2027-06-23T00:00:00Z|faa59d965ddfd14e34fa32fa908776c0017684d4666360e483a0e7c3d622f678",
  "ciphertext_b64": "GlzYce46Lpuj21yAtc6Xur+n32Lth0lzv8NPbJUMRFEAl6cTCQHyCnNcE4KkUMdVwk/f4bh1IN7QqF/gOfNijbNnE3MX3c+9xg7Y/tHeA1vD4BBtjhRnKGGvjvfLCC1LuQRF2irgXtynfNDc8jCBkQY9WBqAFlOuyvHDBxhSHxfbze4ebXHp/NPJhzTYzpP+7ujEI6mqDHA7+o2hl8qfa6otaU+ytBgDEsfh4I2Jks2FCrlm/u8BTICTow8LcCn8D0HV8UtczOMGuf29E+/7dH7WQN3sZv3oISgKdsuZh5wi6UUReOFDYWCcTJpe4u5xzbMnfp5Bx84I608UYQZ8K7wQqciwxZhB11/2wN8ip4a+5+2ZKDk0IH7U5YfJh1Q9Yjp38JRwxr11s5B9zMsCwwu6wWreUmUUjoyormsz/0rvtGWwd7A2ms0VSN5qmQ1jod/NJMjPpuAK50MAobcCgVWKyWnhoRwhgYwNHFDF40V3XTTvbMchU3Bk8ncJ5VY5tcjzgWPv8l+aameigawgTiZrsiFifkWs8Qo6mBthAecbipZ0Vmzpwym/NXBQRGW9R1XlnLElXaKAGskFsByTnYYTEQvt0l1Vbs5qVA0vqTp67WFz+Vpz3IEkTNfb7LHjo+SusPkfe2h/+exXb9kJ3wj3XGQV2gni5dwqXtjWI72nypxpi/9svq2rjv0jb3LrC7YRixpmVnw3rszneZIVzBLNFC7xxYAwFQubbe1FnJw9Nru2A88YVi73GXpZ6PfFN5Eerj7PtxXLuqszgJsk7Qq4Z0JJzzBlRc8h55J/cDUqdTTEvgrS5ll89wa1KeigdxkA0eqgEry346Vkry6UvzYT2wVsS2gSCT87vt4Dcv98aA/p3nkOwxGVBuOM73DaTc98+cu09JDFcbPivNT+UXfhD7od0102PmFFs6+aBbtME+mWIQeZ49dlVC9arKMap/cLnwg3gWDIarFsIpWU/FILFkz796Eym2X/iQeQUK5inAjp+u69LiKRe4vQmjfIj8FpQNH0/6Aqa2IGcmAbg13g2fos1Tf9qheuYgcivgjJNG0Zxqp1Rmn0S+vRV8meGQzymhwpxo11F3QIzxL1rTcdtWNijU9hJ3j/MFEEiqZUt/haYyU6EjSvoYYYMCQjUOvYKqfi2mlBZ6BlpA3eu60hz3tWYM7gbAHxgDtRZK/Evoq6m/JoMPrUekXZHcGl5wTOsHyaTdFH+OBAOCLWhJUf8/kyFLPFQWiPSoMe7bJEF6uZZiPHYF/pqytNp+Pvp0f9Vko2KnjF5DwZmcPVcAdMwBDYr1WGmZz/tXQQmZgGDAEKHYxlPCs6DAF522vSMXIewRs0b8FfYG8Izi2ysCzIHDtLLBMEzSVCCBpn/vE4MnT4gCMkiWONZn1Xbk9sTh7X2oe3fcE2+Qygln5DAyoUvVDz1mQ3oVdb4e10A0j1hD1u1DL2bl+zSlBqw1Ju1Ff9xHhgB/3B7xni1P9YWKWm2ur8m52ucwe3Sebt/VeC+Y1bu4m+5H66DDcO0zJ9OFoqtROJa0XBlIvRpQTnZlRgbvUwAWDF3gQL1yCvfmQWX6st6yvmerER3X57EyTUNrKNdYFV3nQzCyczrTEIDrYVKJnXTFjSAxDpbekRri0mMHuEbJkKb9tLXcE9XiOD5HqixRB2idiRHj0or3SgPJPGuxmgO6ELjU7GbNv6DlCWKqcLHiDdoriIhmVlX1tAml3aNE64U3Xp"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000552 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
