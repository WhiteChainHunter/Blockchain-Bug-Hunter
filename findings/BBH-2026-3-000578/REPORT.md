# [BBH-2026-3-000578] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000578` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `190bf74b67fe7b8d4a54c3a6b6ec9ce2403d20190625ec695d3444aadd60765f` |
| **Plaintext Size** | `1217` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000578",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1217,
  "plaintext_sha256": "190bf74b67fe7b8d4a54c3a6b6ec9ce2403d20190625ec695d3444aadd60765f",
  "salt_hex": "bc098fafdb4abf00e7ca1da1bfa4c869831533e22320ff74f198c8dd21d91d0e",
  "nonce_hex": "9ea952af18c5186f62d772c6",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000578|2027-06-23T00:00:00Z|190bf74b67fe7b8d4a54c3a6b6ec9ce2403d20190625ec695d3444aadd60765f",
  "ciphertext_b64": "dZDx4JshcW3sD+TmIeAFi4D2+KEDRztlasWZIjJZn6EZvI3uyHy7B/6RjA4JplDOw+RcgZDUuK5hYnoNofXxsaEx0ojJNOQv7M+S0SomWb1W9kbQj4ZQFiBwCzD9wHtN3hook/7KRFFZMvFb5DFSNO5mnwH9qPLD3wZSu2OvRSmp0pAz2jxnIvav+U2xC3BLpQLy4kdfuvNYYGr7p+zhzaPFvHtDZ8B9uxJkdLAzYDw4kSnCjQrh+HaZIhT5hFAEwIKQl69zGPCOwm6Rw6BfJnwAT8NpY+csKul5frl0T/KvB1de100ajU04kyfc0djYnVvCXLZw5S/pCT3xtTvvqUgzS/EvF0elNLLNjDBdCzm8q28CTRSIZzmkwNSEZ48BYv2EIovXV+B1nha5h2+IQ6nGg5g+tkjiUZ6vy6Y0gFBfp9kq8bMetFbM1KxGjWzwB0ElUB/tF2Zq+8cYn1JSe7sGi68j8sYke1TSQzK6ejSJNogyIKioO0NozkWDghi5o1tkRrqPGebrBYZ9lPYpuz8QYnS4F6scQ5xuTiONyMVnDJQ4si4NmVhjwZsQyUG7D4UvpGJmA2gdlOQ3cOXS+6QCA+dnalq5TVxRx7z4tu/r4TM+fEZLksJ5HZBqAC2y1FNLIqP6wVH2TAuzVWegUbIVfHBsWxUqIrlVnto4I9xYIVhhuOtEADKvFbDJjZe/0+K1jzfH4knnnA8PCzYs+0aw8Lx5YurWPUa2z918k+wEkva2MTahwuRw1A2m7egqILHmKVoU8y7c/P5SbYKfROInoz2MyCTVl0LoDH10AvGgDKoS+JHUwwG/rGF5TtHBwuNNRw5FH3UUyi4rUm5sHKnZJWSsi011s4+BdBrUUsck9gfnQPO20p7V0s8iJt3p6SryI4Ej95dIBXAY869nujWJFpO4ppLEGuX4tawsmvS5cj8u6WxvaJjQwgvOIfgM9pVnRuTM6YGvTcZVqC/f18A17tAVzrIT5SVVNnJR46OyzVBdesteMMNLOo8d657ua499QowQKFhQrJRK+OOxwID4Vgt2hDXj4uCaG6veVmkJFXEWtEkqHuNNn5Z9XMVKnZvvFcQSe4L63UL5SJTSPa6zotuKiJEYRts9IRGwbghQbfbKD0odU8vhTQAboHjyVGxv8gWg7yyYnmhqZeNuLoSic2pD5k5OSZaU0nN9vkLlDMrQqj4MI9Yu6UKEaV5elmcI0bl2HUCWzTncNtlikl6sQy+2jsi95UoVFILpagi1LThWZMq0UzkGImiM+qUowv+4yBomy/4MBuPY3TNQFLx/Z9x5Zi0rfVIOBwbTXKmlV1Wdq3dj33I9y1gkkD0CVwqfDxESiWDJecFnfnaWG2vOHYtUME3A1lgDIrFW3DoXhvUkJp1HaNyt4kMpaWaNKh7pawvB/rtHtk9/n3kRIZmjkeF7mih3H4LKwTpOCIJvMXB2XN5vjwTCXfuAqLPD1ymCt0kdtsri1MizgQKezOplI14AKOdQ4Rvc+GCvYGI5jyF22jjlMezD7WtEVe118FqTrSTGQ84tDrrvGvOT7MWofzbsL/dGAfCoACsWCvsfaIyXhIjgb65ST5uVEfxhyX3PNi2f4OOJZ3k2nxo7wPOALsyLaa7glABfKh6QDV+J"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000578 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
