# [BBH-2026-3-000581] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000581` |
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
| **Plaintext Commitment (`SHA-256`)** | `e165464affe7e1641abd0e1f16a269fc6aa0f8aefa9e580b5559bf6cf7400531` |
| **Plaintext Size** | `1178` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000581",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1178,
  "plaintext_sha256": "e165464affe7e1641abd0e1f16a269fc6aa0f8aefa9e580b5559bf6cf7400531",
  "salt_hex": "fe2fdd8dd26e203431c88d82bdf48ecea031fca691e45fa5ff806134c64bae25",
  "nonce_hex": "4812a8ab27a0937288dfbcb1",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000581|2027-06-23T00:00:00Z|e165464affe7e1641abd0e1f16a269fc6aa0f8aefa9e580b5559bf6cf7400531",
  "ciphertext_b64": "0WoSI7z52ZcXD8fz14+dxrImO+0wXJnuLx8i2iUSxc6+VggZ7ExL1lrMktbDKQGRm3rLyWyGy0xv5u/7fxLK3Fa1yjx6ocgFopU20aHuIY2x3tjMYD4Kv2keBUdACRGQLTMHxX1oL5KVTl/ok/dqLn7zLLQliFiX9KheARZGq5Fw4C41HdeKbwLsuSu7KDiCgTqt5B7+gleYrIcz5MRgw79dRuEZ07nDundPnI7NAq4I4F5Jq/46o4v5CJHeJcMBv5BGGnhRghJvIr7PdXyxXsZoeac+c6+CyHN3JO1wLakvBsXrDApM1fszRbbwqErB/ClmaMlA1d0H5pdXhyrHNV4q1VkWgVQ+/BJvHUwskHT5B5CSw5LoqEVdF/bOHg4YWwXWk91QY1cfWNevv/jis1if0KUCby4RS2KW1gSZJOpek9fOzhiXj6LIBjaxkCZrohcWQLEMX6vWRh3Z7xCrwbnxoxHkpnQmFf2dH0pY7QEYsioO9bAs7BxvK6gw5FroViOvPL244PYSZg25xAGFdJ2S3riO6NxxnjZZZKWTVF9WotgCnmhAf7usT7NfaNZAMSohLqFzYAvAxbvxAaw7RcHASIGbtklTLVQNu7PYELxg4gLHimvkLxCN/GwXzVKgGqZfqCh/JBhLDDaZKqgRP5m7wNLZOeoMHG/wB4d+9fMf4CJjPFIdHPksyoKOP+88+bgMgcym8wjNwUb0M3/kjT8dLTufkXPHYihF99yKV+90OsRD9GhwOWczMLvq3PdHACpHaHjyx5dfDz9e4ewvIpZc8+JoHtSLCs9CU5uXj7ekKVOwi5V3NbDdg+9T4P0DmCfaxFNw1XAiT28+f5/ARve3SKoZZcFEYTAOE4g6ugwqnuuVtcQ80P7bGNOmd1xDG37BTbdDrEejkY1/rIxSqFH+zi03xVJ27DLfrnRylsZQjZpVV0mbnx11uVHeADWeJBqe6XkGZKLunsagiGE66Hm42JN4hVprmjlBESTV/aMr1PkPsTfCITmbGW8Vwzi7qvGVrLeaUxtf14VG3S5BWvTO+P51KHBc4pMG+2CLB8TYzGk5LLT81lOVL+MK2h4OzVHB1S6Mo2ccmuW000JrCQziubmOdKqIMz0fq+Y8V6/N7v8iC4u0rlWhZDiujbrFOFPrntRqkT+wV8mtlt3RkGC96mWXTli9PNRh8hxH6/cYmOE+NGCOGKX2A0p3FTzDqc6JikbAeRWlHG4vMJrh43a8vfvz7VxdiYLJoujqojwPsJ3zyyrHTLt1d5euSlzMAFJQKuKNE+hZe8siiIL2OzLNSQgrI0T3GXMaqQFUo0+3VY22VuiM3/VFvPFSpUUyQsGAf8mdqS0i4/oP0kIZv7liybv1Bx58Ln59K47VSeGs3YyVDGMunmFPOFWGurf8msm6cwLsI2O3SCENra1UvbMxGjfkIMIAJ8uzoKR+Sjvmh2zFHk6abKw93dFGSDHPaRWSA+OOwWl9obzctdpybGhZREdNIH8XBtqf3yuBz/IaxVtkiBMig7CDc7DRZ70ZBbv0c4Ng03oTGiPFtCsNQ2EDIuc0GDpDq+KeyUAsrDgnkZIccZMrvkwD"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000581 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
