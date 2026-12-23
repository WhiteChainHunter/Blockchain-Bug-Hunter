# [BBH-2026-3-000526] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000526` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a8d3ee3a1cce3268ef3906804feeda3489409613b26492578adc5b8064eee801` |
| **Plaintext Size** | `1238` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000526",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1238,
  "plaintext_sha256": "a8d3ee3a1cce3268ef3906804feeda3489409613b26492578adc5b8064eee801",
  "salt_hex": "329264decb84840d7b5e597880199b4c4d34d7c9ea2fd3bc9732c503fd81c1d7",
  "nonce_hex": "38c8a6d068d58c9f4b6e1169",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000526|2027-06-23T00:00:00Z|a8d3ee3a1cce3268ef3906804feeda3489409613b26492578adc5b8064eee801",
  "ciphertext_b64": "NZWW+ICZ6WYk5AFJ2oL5MaT7WG0MC7JJ9QeAyLrLksPHPXOCZkDdx0c1OoE6rVcyH2S08t4Y7kEGaGkQNIyN5E1iY5g6y6U1SsxhPm1hEGGCm24uZyVe366caMcfPFSaT7OHSK3Qo6TQGzjeoDyz5YaOmpRhPxxpSvqP5vRN2oUjIg/3F4HBCgSo+4OSMya8kcvq/OsunmvoBtISEKWQL6FcNL/KxJ92VxRpUa84mkEaFZb711e9l8XQFEu2oTSKn9ll48ivWaqzIplHvQZbp0oOll68LaKHlAiYZWlTzAAnJm9ysfud0xFkTbeO+euh+GewZDHXlHQ7FmBwNs/24fDNq2gpcsN9U1IIwQfpas3cQ7Q5Ckg0qFgRPpbmpK+YBu7xoMLXhJwliCis/lfHTogMImGT6v9ZXydbNuLTBta8jVkS52LEtNV6j+1kI4/88cnYQ2ORCgKwwOX/GMyEtI3pttbGw1m+I1mjpncp71tQs8z/BXcC74ZaL+IkF9g2hPWFfaU0WfgcI9RnMCCiyCZizKBY6ElBf+wLX5Zjuj2Q/lsMs1UHsX/ZXsWcmJUoCsdVkfrUO9ch0nXyo+rPAMM2AqKb/v8nGaglK1rW9XjsRncythzMc1ksgjymwUx2KVwV84jtReOAClqm16SQewicuqdQuCA4/ZwA7jm4PWYqNxToTXDmCwUYCbaoHsvI1muHY4wIrL43G2ZVJf5BZEU62u8rZnTd1c+Frb7JxMYvvYlFJmQr9KJzXTTQPRCUspDPsv7wIAS3Nqo+JtBumspdmQsnAk4OOnhOhVV2yCUx6BY4iBHXVfolGeGM0sG4rkZmkgEb0NsO/gvY8kCjTQL5ugEB18XplOuHv/baCSZQvMo1/YMxDsc5fBsY4XiR5BoHkcdZdWj9ZpXUb3so4sdgWVJzJv9eUb2EauetoDZ9y0Rc3gsh9Vk1o/fqahboShMlLmTnAHbxMvQ/MXjjvzQqKV5rONSVnISEFeqCbiioZ8DILevvqZsZ7j6gd2piiZrQh0gQNWdWPqQsFHXxMVUvJyMexpUVEz/vK1Hz/6N+4biMBR8+6buyZzg92ZJBZ2aMcRQ/3b2o4pP2xyIEGg0Y7zKA1JnpNvq9fqUXXJIiL4lWJxFjPhZuIgcOR49EY0GjJlre0HMjWnck+L9cohdhhwaNAoYGeAD2Kej2Ma7RiM4p1ibhPTaxxKppYlpH8EBOsAy6ufmh7v0dodkeMs/oTXPCzaeaZXcEnEb/H3u4lzMZP66e4j//Rx1ucMSiJLL4ER3VOu5+u6h0kWUnTB5d5K0ebQCs/izqoD5zwhj/5yPDsPcCbRgioEaV6s/o4cJJ4lVaOR9/9JR+Z/Sy6Zxsy9uYAAVRp0ZNo0XxKA4xE2MLtQ98M8kkwUVgbpEVkyPvyKrs1AjdCUPO8oCvgMEOUsQbP9r7ssosk5tbJd7QJFW0kTiNJqmiCLav+RcfiNSpm4awWgY6jr6Bu+qQu8TJRrGxPz0+KhXCciaJQBl1hnkLpZlV5RI9RAq1zxxXYHVlEIbHVY0xrq/KisnvosYi5QDH+ANamjFmZZlO5VPUJaObpmBNtesnOjadEuYUKDduuhicFCLvdXudCbKBK8Cts6ufSLpDmLjq2SM5dT1njStDd9Cf+eFVEd4YBrDXAgCroa4o"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000526 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
