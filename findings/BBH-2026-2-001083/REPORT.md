# [BBH-2026-2-001083] S2 Medium — Sealed (`DGB-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `DigiByte-Core/digibyte` (`v9.26.x (develop)`, commit `c5449487c5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001083` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [DigiByte-Core/digibyte](https://github.com/DigiByte-Core/digibyte) |
| **Pinned Commit** | `c5449487c59e09171847255213d2d7b90122207b` (`v9.26.x (develop)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:02Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DGB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `07e34b9d61e46b25f809fde7a58fc33375f5641e4ea369c9c9f229b746159457` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b7004995a38a08c5ea60ec8fbeae9c027f1520a6bcd231f6df2118f1b83c21e9` |
| **Plaintext Size** | `3970` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001083",
  "key_id": "DGB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "07e34b9d61e46b25f809fde7a58fc33375f5641e4ea369c9c9f229b746159457",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:02Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3970,
  "plaintext_sha256": "b7004995a38a08c5ea60ec8fbeae9c027f1520a6bcd231f6df2118f1b83c21e9",
  "salt_hex": "1c9ce8e58721267e15188e7e14d90fef4db30aa58a5d77b898c7d78dac3de697",
  "nonce_hex": "f693367b2e55027e591974b5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001083|2027-01-25T00:00:00Z|b7004995a38a08c5ea60ec8fbeae9c027f1520a6bcd231f6df2118f1b83c21e9",
  "ciphertext_b64": "CRLasARL3QVVLSe+TWQEWnzMV+W4ybvaFLvLeU38cM1NgMaPiQt4kbs1+2VQ93AxPjwBNivBwdPsVOSeWAUTM3heXoxl5W0SqMqPgfUIwXkM/eAhgnrbYmx6vux/aXGUhm2+DvEWgA4y2KzSVf1GcRCoawXMBMWjI+If4DOTMpMbiPUY0+uj+fqZfjVoV60YQsi8RkveZ+H1tNX95ce+FwTRYyeDYm2Sm1MIFSrQrjlXUN0BvFI9z9FJ1e46S1bXpci3erKI5AaO0a1S+LdBQJeMPEYNDY7UT1EyhvUWt0vwCqRBUIgfSXD6JxLR0xNX3pHUdG2xQeoe3ZHvZ5Ox5z7P8X2JsYuE+amJVRNRCHUdA/LEV07EK6FVdSO7NDFZSi+XnKrUSsTik4Jut+Kl7ylOB6efWgbVq9kWTDGgAEOXAn7aIR9wXOSDF2WTiw3kyHv+v4nV9DoBLxBGDBEp+1hfUTFzBTuvQ4jqrAMmM64wW3jHIC2Ig/3hpF7oe2OVRn974pwB92BIQqArjQV3uYKDaSXtUBUv7+KbitiGNupTtNdcotcXBZXgdWaI0qNkrg2rBI0US9mc+5WCxORm2xjFPHPmi2J2SlSQJ/wHLiSfnER7keRPlQwnbrPwJYP5XkNxhlO3p5DdEY7Ntb5Fyu8pndBd4+WuYOZAeh892U4pl1yql7FnTm/8eTymblGDsl/oJY5oKwTvi4hpw5wvNu8izaj84PTu2I8AaBTatDSqlS4epuJXQ895bNr9HBNkJPIs6jkjaSTAC7jv45n3puNq8UxgxUa1vS9M8aCJ4aclz4rZ2CH4C34NWwEOQqNgMwoVeIPycaMxQtwP9Q+hgNhuBlQS2zaoK4qbT0r8p+nArk7eUnqjxbTO4PtbuCzBaevq6T2Jr9O6l0Pf+e56aNliTUGG0/KzUpJ4dJvsmd9ObMEAcR60g1BkXWKZzvLN4SI6ykxGDxfs9BiYtwWbZoLcEjw6+hg03iN6lnG554A1zwaJ7cMQXPOhvdSPcGWY2NpWublpNt7XeeO68FUVsoUE9RAgiq2voPCgqvMu1ajc3ZVMdn0wp7NymaD+h/0A8v+GmNPB7wy5aSvYk6VUpZDaNQ83sT3FW/wzzpSmj9hJCrSMX7R0W6MW8gUXPK2mjcVJCaWw+T1Kjsv46FLQJM/YpCa+H2X9Lioj2Y+H9d3ws64mweP74Xgr8bO9lMbDSS0jpfjINQ3lzfmDQhCf2lwOiVQU3+E4GogndN9f6NCCFpoUxnPu+RHYHyKUM/jcc8lj2ptlNa1IsUrhwPi2xLPQUh9/PobKi9dDbZ9yZ+esiRQuwsrTsw06GO8uu9NSsgy9iSkZuVAYK0+Fxq8eS89DY3x+GIAZXMDEt8nKSF+9eDVV5uAtShVYmvxYFich6eVIe21A82gGPMGW57iAjvQIv+Ygh7w7j69AsMaF2rhiXMOO6IWPKXjfQ7OY2Z+HATQeIadr0+Z6mv/LP8MtpfVcqARaVqF9RJo9KpDXUQmu7xdXfPQKjBt6WganaqOJioZOGoQUZe6mMSKNPb3L2q8za04NTPmFSXQZSquht+6Q6dk7Cov7ZoXVjQNJvy85WRj8F8+Q4vXtlibzbYdybJbZRidG1XWjae9f0PxxsphN7khHZfcc+HHo0f/xPibreLc6hyAc4DAqj//HYeW5v8CKS91mBG6c6czxT2pjIg2J7K0kkI40UJ2U1UY8kfYaltjnTUF1YTXy8Oo4Eao6dHv02n3XLXtTsv9MxHBU65UyTn40N9lfJkL5VmwjPWH/ILV7jgCJSPF2aVF8tTyxmg4udjfh5QTeaact58ttleraLd9EX5gORNjDgl0jIpaayVBxGAKvTlt/6fErRdBHzk//iDcqQHK/+ynntRUIqGenJ/V8VxAQ2CG0YxKcnEWR/eHDsQXRXprT7tNe2QJEfN/aF57xL+Br0aAC9QJRoy4LU7bwJm8ReI+Xw37h3QyakG/x0/JvPXxMrmTraS+qpTFT3GWNPu0aBbDyfZzQfU0ZWvlYS1TdfYPDPVgyt9apIK2DvYAC84dtwpLnuFQ5xp+kUxKip/HN0tYQCR8bGJQGovCpYZkxXFUbeUvjdmRLT6YrqycEC3X9MVfitfPzdTlijCOHYsXcwwd7UsUslepU2zHeIz1e/7yV/Dway3yycCm37tGn1tb6SlY5L2WhDk1SJ4zfdUEtD8FNJ3ZMlbWU52O9fW9t6rt6bUuZuHwnN3c6k83g5YYx5gOJ28/7fFREQ3xEYw6U2t76DnfzhN0oJvS7DQRLYgrkUM+lHoYNnzulRSC23FFzp2cmlgsm9WgMaKOCRKNMvZlDpIH/8VNeZX4D0HThRk2PmLiMGWjkeg+aOMJLrplSSdgFHWcC2erL/8b85zt132uGluUnDz5m+ikvXFSEppVCzPcPa0RsxEGxad2AgR29EiyQ4merA4WqxiybY5vUVekNq0D5WJ29m7Pck3jcQMWMZISAE8OWAFFpGpPWuD0IBiR+BOk0ZTbpDif7uERkoSgc/MP0VrKvYvoCwi6Y87mULRqC9cs6+7FQrN6TltbRS7p+WnCdrD+thiGQAK5MLraHGlHNGCevvyZlCWzxo87U5f3IByj5qR2FUAY63geRhPGM3dgpFk2vq5hYT4gw3mZE/anhPyLPGtJmectZ93S7VENAKPGxSKJvTAXEplk2ecMmquAQnQYKUT8aehnvCLPpRHDPpZv65N9P5jaKhRAYGYZYgNj7nbEyw3ge+dbT6zI4ZwZeDGwlZKGWcZHAODA1hCyddznFSKxo+1VnpTCu9P55/FcxsZykoB/g6PtBXrIhT2NNdMxn94Ow3hqLg7Ajichg2ZXdQ1z5+BffwVVNLhw668Id/aSmTKjMN6UIQUS16ymDknJTDob+UzELXojCmsCrJjvBSZUHFRUaW5VqaQkZpXAs8i7MhB5GfBDCONNraUT3rkJuvq4H6zWJY1YTiIM+eiWIZYtAGj9aluQDYXcdRyQcNFouZrCTR92I5Gd9CG8ApryPj4D4J4EQv5oZZ89XdVaJBsUbJMIBz2DJAaf+XaJ8dOrsSaeaQSr6imChMTq33Nc/Lg0sBlUrwhVx8oTiQw0w2dAFPH79KOUyIyg89Y5PZCFP3Q18qzCkgOP3Atvjci1UgOd7PbKGo7lroHGBqUAJmbddHf9prFxTc9TgQ7JP2XBwREO5zZUndGdH/hiFq+YUc2ceJk30xZCus4sGIHBxEyQhK/XtY8e9wWac4s2aRug9QpOtJhtjpdMI9oquncVSDmJ0+5EsVLdW4fKQa3cXYTa5rekOwTrMhu256NgxVVzV1IOyJXS0m7OXY5mv7xKZQ+qo7EEy9LDV58ivciNPXrpEOW9JsMFszAeDOlRDrwmfMrg2wOWcITTBY4qZxfTZQpKR5RFFqyA98GZ22UxtpnwEpr5DCgAASMb2/p4NfKMGt9BllYsuCuKif8Fz0OlyE+uOIZnkMcLRSFd6llcEpCTt4dQpXWk5+fdBO2VlsDvqhrAsAeMViKm4A88CvFc5md7rdLxkjncMgm4vGymkf8UjjBN45EjlUalH2WBHRmZjBQU1lVkqzdX0kqSm7W3fVpxu2T64bipwfCgY34PjhZmFkU4phXQ1rZyPhK4SRryRakwQmS+t1Og58nFo21A5M2JE5hCv3ZiH4vQ3p/b8ZkaHwAPeC02ilqzMsZpUlcmmSGJKyR4fZ0ajtVoRQqGlFNcETu/Zic1XKq/iS9RerUNOKcCR0/UaY4iNnizfauEd2o2uVAbBlsjOpSW5a6EjUUC/5bXVTR4P8OMe8aOgBcgfTe9CQk+3+gK3zTIyr5JM0H+DRPa41EdRnpzJlkADOWCe7dvvEzWzAw6lnZig8bU/Rxnvn8V3H9AyfmAQ5jFm1sBKYD8dWygRDsmwlgPK8fD/EGUzHFUC/x/FaPpJSinOQrqCorcgNysyuS2/DVOstkRDmXBKziFV58rfY40CB812sW/BUeGxo01+GDONGoesp9B0jUTNsMqgLnK6C8cVyceQUScTImjkn1xeqE9dyx+3I29xLty/SObUBoAMbqEzIThcABZx8R/lumClg90s8phGivbDd66XPvWeGT44vRc22OG12ocPUG1WmsAF9pxPdWfdVFjsgNCr/xnPcx5GnGarbExq57rL9qnl5EUhyRkyTspf4f3c4k53FWQuFtLK/eWB+VK2WwBZWNC72EOqoejedGZnNkg0Wm49u9q9cyB6z69ZfC6MfoTraxYayek3MN4/5zPsyRafgMLGSR5f29JBt25Lpv7g4/HuqycqFDfxierZ8K+Jqixl7C7vfL0oCsSjAw8CQawqARYkuTMWU9RNlD/6MCFX2cRzS7Cmo9jXT0hB40j/My1ZAjNap/OqmVlBeTPaFP8bbxmx578EH0MjvneakllQFmlATbJfWc54FCpkoP/rjtNuRbT2vgg7qtmKnzvJIaQqtgFBgBGJ43upFEIEF+3SB5OVv5/ufSaaPcGz6LQsOUPlPdRYgTaidD0fptrwjzdoVMOk4UF/Q8vF9gX7mAjg5cvoFok+lC1H+J3lQRQ+mDHW3gEewCCl3dYrDvC4s4Hf7KcipLrudyjm6Pd6uiQMvzYcoXswP18ip1PfBFQexTku9cR0UVNxiyG2wQD9ZjC940ZJBieNmlHjU7iv1JwUIBSJAGxI3uB+Lvkk9nWsdoi3pOksZWYbmYMPkm8V6BMQRt2pTXVENOw0r9yZ8b06+MUZHHeNwikmP/lKbuer2lFcXZRcS7dReSdJtIdw1O/xxkA8IkvpCMEr8cXAy7yIUvJ04iyqfbF5sLFORwKpAAy1sesOnAQFinq7927WI1sY4PObkgJWXvQV2A8dzkYZGQrP5q/3Kag0ss8RfkazPysV/C6ffV8jR9LdIOeg+EpO6eBeSp6YmE+ojHgc6LXTYDHSWGNKMF/DvVvvLHRP4aA4lYNR5sciK3/FRBwHbtT6j2YBZ2GHYhxNDJ5W2QoPZt3Lr4sSUU5WVp2CcYvfhK2axQk/wsgoHS0bma5jwAaaskX6I/7Vrz2byoA1yvEB9/6W0lwf8yeXeBErYJ4LcWLuvOsobNIPm9EtQqTEZNm+8W0vkMOe991HmQ3146KrzKifVLmxeS3Uc6m16FJ6I86nqMTncjX7BRjffjApP6mUZvbtG2MJnfz9hPertD4623qv9T6hF1oWqpP7NWbNrjcNI4nI5DTCsajL4AgThQjZtnXVR0tR4kkGuihFnnLb1ezfP1rOgq6WNLxZIwDgeqt6qFj3Iz/EKO3da2E2hGKUnrXXIFQ="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001083 --key-hex <256-hex-char-DGB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DGB-2026 --key-hex <256-hex-char-DGB-2026-key> --write
```
