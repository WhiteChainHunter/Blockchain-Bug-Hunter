# [BBH-2026-0-000544] S0 Critical — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000544` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `e7d0069a81d52d8c090bad16b2f62775930ba031a587b5b0c1de654e01c6e2ad` |
| **Plaintext Size** | `3308` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000544",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3308,
  "plaintext_sha256": "e7d0069a81d52d8c090bad16b2f62775930ba031a587b5b0c1de654e01c6e2ad",
  "salt_hex": "82e7339edeff2a6f4757e4a3c79e088691eef10c8157baabfb64b0f4878add9a",
  "nonce_hex": "21606bc60f6200ee32f734af",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000544|2027-06-23T00:00:00Z|e7d0069a81d52d8c090bad16b2f62775930ba031a587b5b0c1de654e01c6e2ad",
  "ciphertext_b64": "EVGfYPh5zELd8vmNo0rtEQrNOwXuIwLk9zzrGSdwCO4eeceSFKqCgZYad41J8lkCJRBvwwWOuFVjsZA5n/+H1qKv8JCFL8tF5ow3vkN5LY7orUhCPK9h47lYsiU92w4aU8FVTrFelfzhCK0i5CQ3k3kiKAN/Xu2soZKzkkI7hDqsTl2A3HBsDZmYlQwxC5XzCdwnXFAfrhDJkiwLHmQkW6Hdvy7LJR4hN8270y30/zTFQxavZq2g17yL2D7hYGqTXFXs+haExTw79b4ReUcghSHF3ImKtQ0eyj8CbloLEQ2BiCcaUpiDndSJvL0yDbcC08t5DesbasyxGvTXgmCdvyt1QwYDhAmbSejAHthDvwcMjsD78J0ldh04JN62+2R6IzQL1f5kZb8YBX6o37smqC/o9bVB86M6ypcWV+aOjA++wfQ8IhXZa8/13chlS9OhvWTBVf5cQksTFulgiPx/qEUff577XaPOyoDBBva0DSRumI9mMMmLsWFGFv8+egL2aJNvtQdEvrj8OORp2AkkixoC4msygxc2oX5m407D5Ewfl4GPXlxJ+s1z+H7QqJUYr2qLB4cdu6ou7YbTXonJg09608klZAWaz/ybiuZ2Ra0gFVmGddpY/CG3zZK+4ejOzm/aZIKp87aT/X/bl7JsLBgnZKxx3n6RJbip34zKuCQ5S9x/2+bX4cnoYl8H9fF3vY5yPtmbLFy1mk2aNmHxBPGbxhY/CMomVDEvxjdqgZcXn/JDzGATjld1BVX6WTw8xUWdpQwPLj2Ejx5jLXvT7Cb9NuaJVcm50uOIqAfTxp9OhQEBRjE1Ex3sRpSpDxvyUzxXFysQxdf7k3SQjcdPTiQgHi7qI1sV8g6sfl0uUufLRv2JpHiz81SuTp3x4BAcYKc3QJljA5LedjuAjwmlNuwcNoDaddbdowT3ffwRhzWUtZPrcMLjINbjs0CpC4nEmQo8EbNsoppveLreXiZVcpieXrcJk86VLxWgMeP9OdbfJHWKCzvDsK1uJA9gAUd4cZFHr042Pg0UkFLbB4ffdxuViyGEw3f3cD6GpoOuLieJ0LoShBQRpwHdISuiBdtnCDJ8UW4X4bj8SSV6csx9vcivLrrX2F22b30Ph5GJ7K1BbaxpnLbApPz3uru/eZwymtZ94hyKdD0TuKx7MIxA/GaQeyP58/PNv6WQ+Y7BXgRMGAB8I6m2HxG/shhQmhfjam25b/VegWkmFqE4agMPQ7O+57OUE4lqwAL9k3iXhYIO3daILmRwRcwyhvAJUjI2ZDjWCr/g3dOcEW4pxc2nfPi3JE+2p7RczFMlsSP/78HSLMI4Dgbx8bBEosrJOsj20l4jGTvv8VzOHznaLg5neYEG528zgieud2T9j+D+VbDTz7v3n56QOkMXZY5IVAKfIDim//DdKaj5s2RcNN5xXWCDu7An9VrIp4i2zHO/rOOEkm6JF3K/mbaxT7T3ib6AVsirwm3ifjat8x1DBh0QdLepS4x7cDjA0gbimo69gSx2If6/P7sJwJhN1TZsR1gPW988nsKNUBGhgU2GTWbMqSy8X5xBnSOOOvfgQmhmbUBpdQQdzgVI8+QOpFmYMaAVZhgMDGpwFhHzEBtDEfZ/P0Rhaq5cTgU5X97NabXZgfAHv4c13twAeuzvS6Nm3lDZfy5o3eKTivMucrjgDHSDkAkYa/B1ZgDmt3KCwvnmetEu28UN5iRw4IaiZld2dPU9SUgReVOg6hLMHMC2GuV1P0ih9+wmPxQB4o/nrEgbo4KuNh9sm2vYz4WN7o0+6l9VSxvMEDmp3OF3zYLbLHvR1Q0go3Hohi7ZKb1v0Onf6qY9oU7Hfv0/DFyhNLaIry3nelibNNnG58oDrMgTmCBFzJHqPY2MaZVaqI3nHu6wSP62rGMc5uJxfEfIgeRaYWB2fFTSAeQr7GlZvlqDz/yBZdkBzPXRJj6GGFk0B3KCq9STTKgWAC8dt1TazotiDBo+B/IymCQGeAh5jBpNv77bJAZk3DZwJxDzyfoCw+1Q/3Uwdx7K2QHXjeBOqTE9eW1pBd4MrCyi8Z6pMrWKpo0Fevmyu5b7LsjWUeIx0Ij5CEG7kE+QKj1vplu2V90VJZ8hYA5fpXXHxEm/5eW2xRBQjnavLmYLJtMa87BPk9Fq8fqLh+HhuLeIwIb9Vmf1vwDuuTR7toPvexre7PFt+U8Uk0os5+leZfMX9UbdkXKFAQ6RQTRHE5Z2s2FO5HLR2/lRsE0w6HorpEvOk1nUgIkVRcn4Oq/LF50Ese2YmUG1drIoKdt3XcEkAY92wGrHBHRu+H0CijsLa26Hoxu/Mq8xd9CPb5YKJCNFSqfRm015hB27W6BlfAygtbjF48Piyms88P/yXT6ACSdie0J3jLzHXzQNX3ke0U9/Fs4LzwC28ubAjOtcKyqYnLbvNXGp/t12p1NvsOpdjgMpOx2f2ZzZ0fiuNmS7PwDEblne9jEksQCa/+kSGwcKOyXS2bQF7nknUtaMtL+oO/b1VjoKd0jxjGOxc4SqSHmDQJN+TCm9Z6TB1aNDfGwyNWNFrtO6Ev7hqybFDPGNErPXUD1IrwtmtbPQjqjDNi9HPccWXcPwm17ilANffpC8BJYeZL4rOTR5noA0ZeZLbaT9QfBTWRklc74Fgs926dGc5mzVXTE6+QIEA0TUxdmThMP09b38KERXXlI4KAqBweFnmQUUV5NRuUGkVbZj8shFv9n7ZnoB1/zBR4bAEsgrGr/3gqF5xYztFgodPzUJakzoWKls5dvaT6LtqZgEn1k2jQ+8JGM9DMNFtoh6nLP1Pfd9dd/wRdohsv1G4eoLT0zRoaimLs9sdl4e0j1xWrxvkHZ3ChffqN4YZB//qI3SifX1OR3WxLp1v8p59QwmKh9KkgQAcRL09ArBUKV3bbWskoaFNaLR7jaFKW9myn8YurJzbG1+n6WwEZ7aoecWUYQToL9LHP9B99SD0mJ67UDWgmkxbVED0Voup7EbLq2vTm6l+QPz2JTMkwN/NJ44x9XWKIZR4r7o59Tc6YLx0bG8Xlc1mVWwmBMTqVCFZPrgTGVI2i/68LPX6pJdP+KGeSuk+/7W7He8lJr9P8dmCol3xFcUvEE2CBtO7NcEdTMotJI8/dbh84fUGc1R12tjBT9lwjHbcPPjv/6mKbIWUHk+saLb1gmcdBu+Bg7bmdW/6KD+mcz4svQ48cLjvHyf6bgHA9nZIPMA3fLL2qZ0iLlXB8fRnAoZd3P1ybkwUmvm8TwH1OKs2RQ5OXS/lOiqYiDK6x8Xpylkl/mT8+0SCiO3HL62ctSTaG7fRN99oQ63snjFX7TzhJ3oXhpbgA0ZSNqeL7X8Y2i9ONvVxVH/jQLM50Swxc9zDXgs53AkP6OzXl8zuoMuY1KMpyIBodj6i3dlxEYHoHmuwwCv2fX5KCZbNbYi6VVbrPZTe7FOtYgdBhyT6DDxot0a6Rxvk+j+XqG1USX7nhz2Lmz9S4ntSoiyj9CwIG9JqPY0uwgAjG7wX1q58CM8fKkuH+7ZJ3Vwsv1u79BykkMlP3rOlzRlqJMcY0q6YM/RsB+W3zT0j62Hf2Jm80PEEXJJRSiCN1HX2O/lFPGbTLZmrjw74OlbV/7gqlQId/8tHXSw+kXXDOqT1fuJQKdi/Iy6sb/reQzOFuWh/C4W+QnjrDVIo/eBHTzMkxuuDcIZxj8mN0XI9WdU04y52bEBLUXuR8+el7XvWPVSsR8ghYLWkZ674VYywrvt+svnheKWu+AI89Bffypw+1V02Bv3YP/rI9fleeCVfHGq8iSk+57XBH5WrtiAxyW8Jhpa0c9Xr01Xnc302/9fvF9mmWrAAXCFpOpAgNh9atgCTWqqv/N6E0Z8I5fvOqUH51NQqRp73RV22CC75kfXsTGVYJ+ldSbxAIDi5pEbCPKNcCLN1wtFjCM1DajbD/hiODLMFwhlRlMuHgF8smIyVEMIdMgL5bxoNK/tdrLcLH4zZsxZ14uB0gFi8eaFfSnJWfWaVILTjPY1gSEe0KPzo+ly6VKxaFeTLDhr6m80pLZEZBpg4+yqPmroEji5Flsbpg7Dws0foknfeSOSYbVSNSnBgzbytaLtEmpZTIdX5ZxM1u3zFLOM3jmWaURBa1xHBQE4hp7R0BdWFwnCAS8xOLzbmg6FB0+3eYjlnNoENgHPhDgUTjRsJJbGSJxAXdHS2TvpNXV/XNnJUSLLnqIR06i88wSJ3gLcD9E4eyZlIkG+FbYKdTVaMd8hLjE3Hf0n02jSXRaVi7StPOkOCeG6oSEAyz9vU5U22tEeyo6npHGzuu6JUad0QTs4ezG+W+d/ahE84oHF1rKnRuOOXIdeTqATbeofH93kyCzU5F4GqaiCdQh/PD0Kl0dETYFX4HGNY9jaPydN1hnlOTcxz1rtNWw4AgJaqq0F8b+THSsvj+juat6m"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000544 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
