# [BBH-2026-1-001034] S1 High — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001034` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `52be4f20803a6c60308f7cce79647d53c4e77b2710a696dafb00ffb9cdc7eb80` |
| **Plaintext Size** | `1279` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001034",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1279,
  "plaintext_sha256": "52be4f20803a6c60308f7cce79647d53c4e77b2710a696dafb00ffb9cdc7eb80",
  "salt_hex": "454238fdea09cf4bfad678cac670ef77f91c6578fd50b404e6c1a690ec23d62e",
  "nonce_hex": "cbe8a66560a4b434244a63fa",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001034|2027-01-24T00:00:00Z|52be4f20803a6c60308f7cce79647d53c4e77b2710a696dafb00ffb9cdc7eb80",
  "ciphertext_b64": "rXJDBdvmitvQO7wnpS3G+UVlTHSYsN/+u0DBVficmHMq6iv+F7r1zIaw4uuZDqonkr0mQmQuROt9ih1Lz6wOO8/gPGmJuD1yoDtr0Omu+xgrrmGjAlVJ/ZZWbcOkh77ERHBXiFnhWJvcb1nqSWo4VNGK1Qo5HcVN6U0cs/RMoKwp8A7EOdKi40ZHb7ti7FN1PXNjJP75sFDNmzpxyf5xyfP1PoNZej+eE3ZWAQyeU95hLzHo3qgmmjiYSpWRGxcKRc4i4ne8SWAgVpxsdIqTQTgY3U3GtpYfA5VwLv2Osk8jkr9gXSMPtaQEWbLzFMNgFlntuvTlKHhn5s/Ys72OFGG+eAEUdZu88Q97Q/1aHHh192Woz++ZshuIXHRU++4Qgri9C6ByG7GWR9QsnVFl9ZSPc3nIgGPLLrvcuwKr4ArDmPles4zVJWvBvqYanmGW96Uy5wufMhlnNCBzn8DGcNdgkoatehU8k5J5Q9f3k1YMEC5kao/Yu7vuA/oiSrdHuwjyP6ccKLw/FZ1PRvY4gT9UWCwCuICXwXtk70HtRuMvNprRkcc/nHbbAYS3GKad4eznXFqIuqLmU4nTt6Ki6GXJxqDb45Sw0IhL7ST7eoc2JHZrFshyGN7XhREJY2m8EBCv9/hqcFN1J6TsSe3yp6O7Ku+gQztaOtbg/0mbMe8ulpTi3mMneNo6WX/JdbD8cUnbs0tGLQA1D7bkOWKoNd8aneeIzIFlmEYSAyyi0dhFJ36drlv0a2qH927Ko9fVr/MI+B/rnRT50na/xtH65GmhuQzmVJxegRJTPF6vn8x1v/62q9vuNKaTG+M3g0PpB11vt0KS3zojjNrEPRf7rRrchaGgF7Wwmcip2cKHKI893Im8Xc59zF2MzH3bKBUsAwe5o78FK+3d1QSenN36wqny9jtgyLnblPhKOiNDLJd7gSNW0E2tOMb25Mn5bbj+i4BKbG2/yqPfiifn7vntXgEXdelIA4LhRu9DIG8zuT8e7GUj9yXKpir0L0dJDFYm7PGqn5TDLK7vg8a+Be8SYNk7fO8IfNoDf8xPeoB+Q6WwT/8RwWXT/YwAwsVA6lpHzXzL32BEXS00WOwJWCAe3Fo/6zEoL+rcgvpm05zzktGOErMNvk6f4EabZEAqJf+gQ8MguirQKC7S04OZrq3keLCZr4tSmimKnq3pgUBDB+JEUJyk4XtxI7GWtX7Pwi6Xt0a4M8da+4Hahkg8UuANEKV69fdAUkWdnX7dwr7o+R7Pc6xD03XWMONhmgqRauOAlVWRosNhqkmLdUC3Qo4jYL0EKWJqRSXuJ7c3Wk0H6craB9NbRPBXTfHHFQ6/BXc1AD3V5T88db5/ndTxaLM97ia7k5VLjAITAk3cWEeHsp2mD4TFoPWi9wxqK0LBq+1kzoUEgvM0drXcZy0iMzXslxAlw6jV5lQY00Qyyre8Y5k5+BDjvXrjEnCR9XlETQO11IJ5vCutrMB0tebim/3IWPfXXO0bFNnhIdoakFPWA/BeFRlXipAlHd0KEMNkFhIl4+u9m6ovyeB70ddwefvszkwY/hFb994iI10oR8bMPblAK3uLSiQA6AyH91UlUshSeFbmFX4demt0E3TU6QGgls4GM14G3LYMRvOiPD3XyO+VwHdATNGF2KMo/HoLo44kqikoDjxmYx8WXbjasjIsIFYvdV8DmL4k9iKNR4b/iB4iJPyJCweTt9fnasDIHPk="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001034 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
