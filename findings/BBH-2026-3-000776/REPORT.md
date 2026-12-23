# [BBH-2026-3-000776] S3 Low — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000776` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2afe0c1a8cf8a397de7edd378fc2360bc07499ed8636f9694509b0708572f8c6` |
| **Plaintext Size** | `1386` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000776",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1386,
  "plaintext_sha256": "2afe0c1a8cf8a397de7edd378fc2360bc07499ed8636f9694509b0708572f8c6",
  "salt_hex": "0a1466c47df8969c5871a977788027d4c8dc6fe823700d9d5998a93db10b4fbd",
  "nonce_hex": "4fcc05cf6fba935860146a22",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000776|2027-01-07T00:00:00Z|2afe0c1a8cf8a397de7edd378fc2360bc07499ed8636f9694509b0708572f8c6",
  "ciphertext_b64": "X8AnUX40+r5C5JulQuC0CETii6yiaA4nLpFuqX7PzQC5MYLt3XATs3NqKo4SgZbLI4hxLmZ4T6mW2tfG+2wJUjVCzXIdOUjNB+dIBIshHqJMj4Kz0vjoWqOvAS+y1awCwsPn6ZQWXhrSHnv6/BKWwxETlYdWlHEsyO8UBoYU9UJ+arRnHQOZBeyQmDekfHARum2urb9Hk4mA3BxRkOH2wsaYzVmXtlunngfkSzYhHmfRSVra1T+1BpgoPun00kbuUV9PmgdOr45vjD55s+tBUmCNae5QwFgUMy+aDI4qFX1R1aooQCvDrfPZPk2LYFJYx3NUijVTWdH08m8KZQZZjCuXlUn1N2YZUH4F/E6heAWev01WoInAI03cdJ/s88eO9tZNHYLwJa+UQmN7NXbNM9H8NW3ZZDt4yiqhSzDGsSetyQNFrQweslpnHzQRt4FE9NSQ9xQ8RKEuLTTJI1CUOM0qMWBR6lAd65cOfnqD9h7Ii38IxkVO0WH3srJQXHGHOz4Rk8953Zc8DVKGd0MN4SJHMSnsstK4IODfjAc75JUpW+e0b5oqxCwuno6s2S3/aE4scpWSbPe8AXPm5q8o0YF6O/eCbN6irC5wagmnszCa7eHq9ieRcuemLhfMfBm7wzbPPv3hUJldJdjGpO5sfXuXoOy+Nw9njsUxpoPxYvN5ciWcP+aB19DGjDO5jy+MXKTE7+JACNZ+rDv6QpBr2IngXR+ZFD2YFZH4b4ByemwlBmsxtgwrTcX/ER3t3tHB/ndaEB7UaEKaqouFfPOtRRwcHNfZw0RUh0qrB/GH2iero3jET/gmU7rL8gZgAagmQajwhUnik3LVJ3J7FpGM1wGRHi5jhRT7dcO9xrFXQtqnP1Y1oJ8vSeac7DaGvMKfrcUGi3CPSK3ZFne/VkWeJdhcbxXNsIedVRfx4c2pNJz7K0EuoAYVjX6q68aKUanKu6CACmHAgaSlFiWof4a6F/TP4T3JOr0WvZhge99hs5+e55r7lheK2Z0VeYqPdqEt9VZRGIuekoZcaouvsZv5u0Sdygyah5WeU6LrkisNChwOoJs0nbcI2wlB5ylXJnp/VHVvlyhB2D32TUixL836UqyORfTNR8Tf4YuRp0gWVLFmztEHnqNuwkW15un/hq968x+rWHybIkJU4Xi8BjHWlRfziZMjl/8yw2/wjBDjwJldO0a5w0pEZo8nVkzfp/IQjSIemNqcNkCka7Xl/fu5R8wkJoMdp5B9YN0246luOtvXAo51yQgHM8C3TyrxCe/8Yr/lXbXbfp4SsQgu9YXQgoFLolZIv5Jgm+57iETUDB3hoziAnMUL6zqcZCotWA8k/8slDSMYfAqeQhoRp8e2cZmQyKFGeSN9lgIa7Nxt2+Y53jpWNquk7gFVCrOLIVW5f1yIhwNWhtBQa2ScggOzK+LrGBgM/En5UtA0IEeLuWjhurJvo73mXYVTdo9gEHR7rNxL43FIKUvH/v9vSSD+mVduPRPBk7RlKCxGsZ0ryMDUUvZA7NXDRJ82gUE+FraGMBMH71SQC6xr2Z5NIgSbWx3kpjrLsn8rTi2Pf0RUq8aW1WiZjn8ZXGITD8M6a2w6UeRnvZSZojVbrxnGIbUhXbeWLy7hUHGqbV0bS+WDfvQWGFkNAx0dZWvjeuH0t5okf0FDPBS44SaeYzTkwOKldjBJtj/zhW4MU7qSsiZpWpYn3FmU5iWhOsjE+zzVL6GpKfSRe0YlMf865XoJQQsaqD0/b3A81mh+0rrKUJk4E8fHXS+lOl83ewkqDHpA3WUWkohZ2VIp3t7sI/YchQcRodtOXBOl1z2eixnb6iu/0SguBOveokfFJbFmZvyKOu/PjL6J6G4BPV2E4w=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000776 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
