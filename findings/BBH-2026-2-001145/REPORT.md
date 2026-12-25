# [BBH-2026-2-001145] S2 Medium — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001145` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [HathorNetwork/hathor-core](https://github.com/HathorNetwork/hathor-core) |
| **Pinned Commit** | `4c66c73c428fd30fc354223f8f2ed316d6af311e` (`master (Nano Contracts / OCB)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:29Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `HTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `39cabd474f69da11d73d584b71d5396a56c9a69f340d2e8d8c106d78ffb583b8` |
| **Plaintext Size** | `1481` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001145",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1481,
  "plaintext_sha256": "39cabd474f69da11d73d584b71d5396a56c9a69f340d2e8d8c106d78ffb583b8",
  "salt_hex": "7c0e73939c98bfaf9e6662dfd9b859accfe55776d91c0bea2509651de940e7d2",
  "nonce_hex": "11c885b4b175a42e46ecd2cc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001145|2027-01-25T00:00:00Z|39cabd474f69da11d73d584b71d5396a56c9a69f340d2e8d8c106d78ffb583b8",
  "ciphertext_b64": "q8NyBGYFKTW8RSzUJP3YFNDsRXEl+EEnkoOoieOjzji3vULOTViTnGtKlX1CETxLv2tGHH54v/UQa9id3daEPo53OFKuMtYHnlD9iPEo3zZMww8DqLkMhwVwduuWQ/sAiqs7RhNDqGsnMjVNs/oyOyzIos+MLmb45b1bP86qMlQgGdSSQCE5xgoQiHxhMvucyanHYwgkeeeNnTiYynQ915kE3W6YWDjc1ZRrMsaiwn3WclSAYEGs6EBnnPJXzmD8Cj/MligMOb6bZToKDWC8RzzbEZaWYPw8M4XALonXQcu1lfbOW9dWdXI3LUR1lh0dqOHTKsT1lrgMJ11bKKOWAqUwnlagStDgIhroBzRvFoX+rEXs16YB2TGl8W+Seoit7MaMj7zitr09kMTiLdCFxdEhESIUg6rEr+4+I0kZTioH7b9IwViGBIGYmpDm7Dn8UZg9jCsd10MlicrCYO6G1NlevS2ZmBdhDlMpNanXX5mPys33SsRZ2fM6TU7jjjjhiChJG7q6rAzOsrscNoZ0wSzmzi5csqhXytb3bURRgWwsrJETBETf4wNa3H5JneVyF4bMgnN/r01ZUGglkpVuoO6MxTbCjHfbBC0x2d3w1pa+69GWtKoPbAucFoxJr2PhGRiVus0R4qhzx34MVoMrW9t8lP0mU1dvkSbYaec4fcqAn51p2ZqryNiP6et13e4MsFoYg6JswnNOGUCdpb5DTygP2a/l/Rr0oz1KxkTPqBXY8YulgnQz+3zjV7R6FzlxGLy/51sZDEUuQwB+0k2HWMfiec9Xt+BroiiVJIoK9jlIt9m3VU2u8hixB6MqVUFT+ZmhcZIfQ07xn5ulB1a0h89vhceuMjm1ZSsxc6jHrSzcASUUX2+3JkTfSFkcwX0XzJwR+6rcPw49XsnD6rirKZpmIZ6lejrAU0M8qXN0jHMvd56aJPkePeTAbD+KEHLvwgcxoo/5TwKIYhKEseokySccnf8F4vJWYsLTVF8G+o89ruK7teX+YqVanqYCX8A8+I0rqFWdvGWyHPJrnj1UadqXZkgHPvZToKeRR1ZhQBECbnZP7ftw+eLDSUPRC4d+KAE2gOp/0CtI2n328uFvMARoWCN5vcBXpWxmGAY7ImiOLvohmkBPP7McHYN4nr209HxPQImYg75yZ+0BjAi7qinTiUamRestngrOGlNjgsGBq7cVlTK111qJRyAWwWQYRaq6rY5UkbofvqiRB5S2m91tByes7hiZ7zQRoMvYLJvWBuqwvRE9TTg6cW3Ota5NBdoPSjoIovzN9evZ3cfEHLPL5ZjD+LR5nC8jm1pqxqztW5s4mc4/Xf7fqdT3yK5pYO9Lc5GVK1uxTu86erjqU5GM1sojqACPvnCTPZY0WHyoBE677mdc22+LYwA6cypICwwXHybij6xrvpOdgye1Zq0cSuNCp5lC5IRbtWUL2WGFfFn+O3ur93YiUzIZ2oIqgsJCVRAyzCSIy3rO/6+Ay5x+7zrhT4yssCBy6lfKnfMrQCYC1waxAPtcjFHXDzOEmIOfW5gywfG5M7QYUjKuN3mniFGvtHdCVmS9wiQSRnIl7VDGkDAu7qIvWYuVORHosmYwrXIhQXKKYhGZ9Gfr3ZRBV81ZihdnOKPNZiEUXlXQE6u6hw660GnBpspFlilClzJYBbLZBz5aCLFAOKlyl1vKcSBlR7EQhDokYFMUFmLEXBh2DEC/pm+MctfhMl9SafaSGw8oWMc5JVCL1Bx3yeQZHUEpltkkitQVkVl5wQplglc1ejmDp7iFxWF948r3n8Y1HB/Xp2PHk5ZXjD6JDYjTVbHD4ENrgo/ZbfcqhNssqxy42MCA3ocNZVHoExQV4zl3D+koXeDPVb5M9xJQUPL3Kjw+W28LvlvZZ2IzHscQnru7L3JeqRl8oP1kaH4u6QpV4UpGorFrM44QDN90a613Akk4PqTLMm/cd9d125MNKI5f8Vj8QjvUeKV4Iy/QVI8ULJKyBR7g"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001145 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
