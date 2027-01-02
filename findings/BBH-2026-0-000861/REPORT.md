# [BBH-2026-0-000861] S0 Critical — Sealed (`CANARY-2026` · Embargo Until 2027-01-21)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `CrimsonLuckyLabs/Canary-Coin` (`main`, commit `b42f566625`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-21** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000861` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:19Z` -> Scheduled Unlock `2027-01-21`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) · [`PR #42`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/42) · [`PR #44`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/44) · [`962574c3`](https://github.com/CrimsonLuckyLabs/Canary-Coin/commit/962574c3fceae262acfed3c81642bb9b8e83af82)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CANARY-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4909f2ffc0f6dcbf365a919d6fc98bb531c0f39f882994bb059669f5b4e77e97` |
| **Plaintext Size** | `3963` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000861",
  "key_id": "CANARY-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6abae6e36e6d6d859c4e7c369ba1702ddce98b37935294b3ad65b87f1d07a2f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:19Z",
  "unlock_after": "2027-01-21T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3963,
  "plaintext_sha256": "4909f2ffc0f6dcbf365a919d6fc98bb531c0f39f882994bb059669f5b4e77e97",
  "salt_hex": "f104a45133f9febb188905b43635f87bcb2340d0abd336170a6e61066163a735",
  "nonce_hex": "68e39496dead6ec08a0c4992",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000861|2027-01-21T00:00:00Z|4909f2ffc0f6dcbf365a919d6fc98bb531c0f39f882994bb059669f5b4e77e97",
  "ciphertext_b64": "WVQjRT6lXkymf3gbXBxharNED8k/b3itfNO4MNRsmSxqeNLU96P/QA9pKyduDroBAgKpY3Zs5kPspnltKPTEJe/gb6kQCNCnVK1ac68C85YAn7afcVo1+uw7MJIg/SCnpBNQD7bd0TQm/3feCAPu5Z87fXcWNBuLvLtk2PZk0P4vlGxWtofVJbvNho+7O7UEwJlC2VXDuldDvQS6Haqga9kduGPoqUys7QAoHHTyuErUkjfiVNjXWtmZHUfUpbjQyqIKMw3F9/yfXBnEXDfdbIv10+KT190vmtwpVP47hKbkcEeRlJDWcYuSqYGYcdPC3BJdXF/5lSHJh2R/YX2ezvtR3uy7pCuS4tozRagVybNW5RFQaUJdFf6FvhxSg0Q5waEtD9aygRBm0AJnyD7AOgZBrIR/3MPzLoRkDfmsA/xFj7s8ERuFKMlBYuEUoxONg+qRsTLiWr2eVOTAaGYsWEHNXf51mx41tXpLdvnwJIKd45lgNStmxulE9G8p0kbD2i99Z0w9Ds3BLYFh959PvCD8gAuDJC9V1ZqcV4sMdJhTYzPGDSgUSiofMR2dQGhlKoOYHAIOnbclY7XW7IW8w4X6okcqHVCF+BO8rfKrZu0p95YvHbbQyvJTw6QyKRbxGc7b+XUHqKYeaVaIqOEHDhZ8wKcpM57+LJxfIZERQTaKfZHikLTboomfVgdoMRLZ6Fvu07SSKIq1SZIGStn2xG2KxwcL1DA28gfPbfapULVkcoxD2bKWQKg7sGsz1dqmnpdVGn75GiGtj41/zrfF4FfH9m+o68EwG0lwf+soesYVN0s2hz71m+n5ukwnloI9hdOzRCWgVIucxzqw/SPVTBFOQx96a76tBD2b2Zg1a1ipOUkO0ituCh5A6b7FltxSBxLnHWZ3aeUZPkeQbaVOHd2CWcrXs4ywJCaYPde6jVY0W44tToHPnVq7n3hZpxH3WOXWbxHY3QMNZrFBsO+XADChKTer75ShR++DyWG9WmrnE02LoAheaV330sV8ZxBlXQIIdzzgX3s5Wh8b5CDNXrMGm1Usqb5irXdTWfVYvFXEykbepRpl0JV39mIDgAOscCuoe1ySSpn/6u93nfO8qVLYt3OWYB+o62aiJzQqrFvmztpRTcJJG6w6ILJh1vvH5U07bJNrpsT3f8mWtMAJjqI71B/nh/A3zc519KFuLTQusW2Yf8jjM0dcDyAL2/s25nuGolSVCy7jgFyIjT2ilg1UsCDW96GVuyd8zeXyaLXK2Sau5f30MdrdlP0ZXQ5qesKut7lcmAOVLXTjSaXfu5Duhd4AnKrRFrPsciSByz0QSI4T7Xl3poPWh4pOYItojHyBZjpc8mBF/mGcRo9Wd+28GFiWnMOs7laM/CdptTi4EAdftcs/vp3zWYm7ahdMn+d27BwI3K34QrkdBCYa/ux0B9pn0SJAblwE/w2oLHJtV5+MIP7VuZl6WiN8aUftCpf5WHt4lreeHGz9N0HK7XmBqKm4lS8VDZqfwDOQYWvL9cGYAGuvDEyaYImiTp8FfzLXJ7iuOz8fJEvzBdkDmxC57zOeQ4Iq2ez7NMPQtF1VgCgdnlyH9WT1pxrWMrQI1CBqAjsMmR5tSN8uoRtgB6dAWkztgrSCxgQdb5qGt+3sjfjasoVTGHKwamlpQ5L9IC9KYfWeNsRnf9Iti8tmtg6B3OMXVgET5eTCcIzW3bVyX8QP8uF98FJjtSIGZWBZKD0s2uveZwOyxRNQrRCfigHlJskjIg3e4a8pjLl1mPjM3vwxpWUJHbeqQlgfqaa4iq3kKUNmQpgBK5FoJvV4HjTZuwAp1gvDEC3sCy0CmQ7SECfWqb5MeElEuU04L8ivYNF28271OYx1xN1Km9GDnRoFDkTp6rvKTWETE578RqyzfHy4HRLV9hQ301y4IgobV71pdWEy9wQtRAlK+szM04pCnHHsKekmkoQXNsTHM5sUwSfxlWcikV17ADXVcwCCiyKIR+PIpNceDUMsX+e03zQr5xIh8YAwB7PAtI52eJw02nLJCd4jbl3caQo3UX+eCNCX319M0Fxlp4W6Zgz8E1eIlioFTYgQ2fDHm6y0t+dqXSgfl/S3Ac6lCgVgO6OR3E0hAct0OYnAxUX97MT8EQYv32fFHyTkjsc0TgJGFh7ca/2WOqsqrB6j5UqEE0F6g3bvzvlBQyUfql+XUJSvAzSdL6H4a0yE2nfABqtRRnd1UHZ1X7quC7iOEcOPY1tF3V332ZOH8ia40k5Z/SE6srJRxoJ7KmRkzq7FREBPgUvIHVp1jOCNJTX9BM0JmpNNRarDyxEAuStCzYu4Yt/hUpzoqAxHnTPaszRN9KC/+m5lRqO41GVWX43Vx7cFKL5TA7W2vOtCpTnLnE6NcB/+HvLCc1xoQ0Id2+d6ehak+7L2iKCKYIHynoQLIGpURCs02DZms+ONb8uDaSoIgAvRU132uADGtYnvCACNM8j+1PdqecGqR/UHjz5VtcrlyU5oVMhTS354oEd7Yo7FMWys6e8UFOqDWraWwbBn02+1uguc8TYQAGrq4coSMzFreEPGt/Yp24ArKRDHgLY1JV755HfhiPTCn1S5SOoadd6o0JFYEmDFVp/G8ICwTMcKNKmSLo1uqF2dDOSH9yazzaUwHryw6JRBw+P5LRh3DFMJErP3PEJaWifPHQjWCGLGZ4z+KoW7iU2mmmdCd5M5wGjVyJvdeJQJDKMDU1QqeKRv9vAUDbjtsnUfrATqqJ3CrAFR6OTowpnlvxG5hElUueBNsHnAc3JyAD2k5ayMNlDNkjBgQ/skET1Bvyh3yVvQE3hgK/7A9pY1zru/TzsN6JiJYLFnfVuTRPS2q2YVv6gHwdF2od9rb5tVhzJXHo65j9JlXLvlqujfkmUwgYJYHaFpXRVESqJ1ZrAg2mW/8Oo31Wk+ceAd7X0eqwH3MuzIERGULvuGBtlQ4KnVl7WsbNJjp54/PaEuvaDXR+pbu7xCtxN/Xc58mV98EmzjzFEtS0+t24Aa6Ev0NAkOFJln9CDHX/QUvrYHeJeXEwaeceyoWGpBSN9320bQ/ro8icJ/T8qggSc2Kdx3F7QCReDcKeylPN6ppl23455e7qO4344C/0lpNLHm+9QWoLjPKWVRylU3WkDvAuoMjf58wx1RwIyycPTvyTlnsKYoVwtNCaVtyyhDAlqw0pWoF3Mo4RnN+ZIJaI66jVb5nMKwKJ+B/GU1IwgIBWh2tj6YHtS//m9ZlRCSz94YooZ3cjADBHFmoumZH00YB4hMWsnhG099RMV87qRIvIXlIfdIoAQrKKaVivXy68bJnOlUZBydDoyL1tq3DFhQ20/c8CARCdgqsUPrlF7DZqVcT/m8+eot8K6k4lGC6/klBoXjHByM6nlASblIdly0HVt71SIosBGD7wmX0WBeqVYWzlqlDfrkrr0Zo1q6XRdnluaCpZHRBQLUVk+M+WLFB33y2CTatNWAcWLywZUvaflDmxOBfLwpHEbMTsbv/qim9SmX1n3BU3aZ1vs0k1VObLekKGHuzvR1M6OrdyS1N1I1D7jL4gDhj06tShvFBL59Z72h8Q9gK//KbPRQ/0kqBMiZZNOc3g8yM44qLJEbP0jIf1h+v1B45AtnwTKcU2NrTEnwJyMLPEcT+mrfNwca9iBoKQc2vNSbqDM3lZRHzaWH3jPX1+7qXlpo7uZzcPJJKAEnqGp1q5B91LI8649cE/OqpQEegu4IPZQbr8gun9QPkJC+KspLC144Wz+hsOh97nazBGFXTm1ITTEI7xn/RzXZdr3nQ/ZG6ShDKuXRE6Tnkyc1OiENSxEIL2ELgsT7ctXXYg8osw4xXZDOlVgPOL9EZzUmdv5IGds3OoUx7P0CDoT4hHhT97+dO0xTrWaeHdmKm4PymSaQjP4Eco1V7N2Dn78QypzRH/EGSUFcMUh7DHln66h0+oC5dfQhgq7wQ5SnAcQpzHS7DjxNjJG9FMx4iIVpq9PzOGYYFyCbWko7q/i+N/B6hp3JRQNHaTsKW5c5EsfnKXGIW1MkgwL7MlFOMtaof0oZ33Us2BByqV5DluAZL16u0b1ZppL6x7mWfeA804vsNahTqbe8nDQ4p2YT6XKA9pQ/EkP5ZqGbQRwheaDjyrsB/7z6mR5QBy5dE+kTsCAZYqZJQpACY0/3YiCKI87er3n8yn4MusWOo7i2Bnr8pkhJLp2yRxFlqRzi9Ky5bhfwafITUbVnverkMtaCMfnW4qCskQw4CevnzaFAdNaKs/eayj75cuqOeKg1/vPBG3wlTpykxalmKetmucd+8fPCXaXroJQx4LWeKjvTfPX295W1tqUOUbCsZgR1GL0OA0/3IhNvBTm/6l2KaczQBLJj5KWf7Oqoi2t/hQe9hIbvoH4IM1xWUDmIvZ41MXP3h2jjryVbJyNR0NiJPTRrOGkZZYqSS9yk5FCp7skzyUWVUmx7UkeqK6I3b6dYagzQdMu/98owMzOdQAaNdJg6h3D/UEEPBBnUouDJV058PPhzVCrBH/HhsgqIFyBCf6fwhRRRmlrWBavcqZKyH2gz6WZS1wi9nsIh9CI9ieBG4IWkbiXqDIYayeAddEwuX8TBxVvcnaIghLfRB6hEm0bLp/gPVSG1JsVa+7xl/0lx1yD2Vzr1lsMANGFxIU4VrBfELd0KpXohEl4zGgz7oM5ORWDznYZnlFjhY//odWs+/cEKRCgnXOWjIywTPDm0I1ObtJpecTHVasiLnUh+/HXq0T5xYI74roPHT4UJ253VXCBmDbzkL2VjPs4jtLONvAd+e130aaiSgqg3wxpvDo5n+TQrdlooelI32EqBM19GyhqJrtC+dJCLayjHRt7SSINlcc0rI0YB8/hBeUeQl7/5fPpYMoQr4fs3P80Zy1hNy8KeHOFa01EYI7q8rOMRL88SstiVTLzrdBQ831cM/Du4QurILJPI7RWq+aVhQhrHy6SIdojfo4isRecOIf0TRNoWZLz73ilGj8KtVpBHPjjWz5RZdH3yWtAZYW3/bfnYZAvnFeAEzY0yxhS+cQV41XWEglAoK5ZjtXKgu0cuW2g+W2FOaS/KfQsTlxEWl1a/X2XCy9Jt/UTYEuEkOpBQJt7weBBu7BY+ZREoNUyUwZ2hdLuj3WPGkw0DeOsyURlAuEgKxiSYIXcs/DIDyQlRgaQwarJto5ObN7PLf2xgEz+ri2uN9hQaXdyK6ezMYQw2jc0wGc1xZIdbQYX7+XOc4TQkphE5iK8xXKnZHHyZBy5i1oYJSbYcN9pvYCriUj5RYZGZVqtsHl9JOjOdS9VVQ23hDybfAA=="
}
```

## How to Verify & Unlock After 2027-01-21

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000861 --key-hex <256-hex-char-CANARY-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```
