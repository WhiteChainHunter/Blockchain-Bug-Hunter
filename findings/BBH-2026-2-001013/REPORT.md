# [BBH-2026-2-001013] S2 Medium — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001013` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e774759b209d83a3b1b9a3a8379eccb6dd4b03c6e1bd748e07a8d2e26d776a7d` |
| **Plaintext Size** | `1293` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001013",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1293,
  "plaintext_sha256": "e774759b209d83a3b1b9a3a8379eccb6dd4b03c6e1bd748e07a8d2e26d776a7d",
  "salt_hex": "9893f8e125ea77fe8504e2c845a4db27c20af8b78364fc6cf13f665e592b6ee9",
  "nonce_hex": "63e3fe780b98826a09462f48",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001013|2027-01-24T00:00:00Z|e774759b209d83a3b1b9a3a8379eccb6dd4b03c6e1bd748e07a8d2e26d776a7d",
  "ciphertext_b64": "DQO5fc+dt5SNAHNV0ShRX5nQdbQuOvxOkPaa1JgRzCXRytcatdOOIvEcewauxMnv4ASJSNZ/9sQp2FFR3SE0+5BIEXps1hWILS2MmrD7ozZOyxUJ7XHjFBcvwqBPx/wGNpoKpZLJ1IwZLEx8FmuL41WP3C/xkQQ5JnHKiXUH8juOCLLZHRcWYQ6v64OsBCgIyKUFLPWN+ibwCmCLxY0qXFCI2vtLfa4MBePb7SByv+ppIMDkLopq1+wTAMyLoNO/9bHyy8hMEteJn81A9iwKJMssH+2TFzFZkJlCE09LeYqcZrOLhUjTf8+uWOqoPNChNE2CICChyFUyme6oTwv78ZD2Da1+UJnOT7F1KLBbG8OfSbPpJwpRZFWHxvQdbjbl4PJXTReQMT4k3YICOAjUapNrNrExNqHL2LK2xcga7U1MrEzHhqeSSAfTGJ23BIrE4VmD7cB0AjVdSqGGaH7ofxnVxFgtyVyKNvlUnQVTbB2cBL69Qw66WrYjQ3y6k1VjkmiyXm3lwiOFlOLj/k35TyBaqav62M1CG2thy5q3R1mAUPhtLUiSYhKGi6xea/tsc1zthyg7qwiPTpn1sWcZ95MYm8nSksfydH4EcVf6i8++QaAm26qZJUoIkmWEPFjos82XRspjkTKOXZ9MR0F5vDEQwopHoKwXDHBohbN04DJPmsIVi0TQ1SD6laXUoYhiHonUkOHys97FFviTNIkqYPR38VoqXhLEmrAlT1wVgATSyIhit4WK3K3x3vKYVuXmqHyXmHpnobWgEwk1Em2avro1gSVqwRKmVmOZ9c4vFX+PmKl6keyu3LRqjVlXAl2oTu3Mq9J4o7Ff3x1ubW/X9vVLroYOjxGLvCbNuuilVeQZnpvmeb3fOX6NR9CZWK9Y3nbsDG3n5zGwDfs2eAHtXDFHGrPiHAOmIvnn7uOyXzmjvoKa9BewWz9Qygw8poT8ZPzgVQFqOGv94iLqh2VQtE+lI+BrwzyIFuQ/J4AA51u9ti5ZL19H4NTJnFk6UIzVKjvn5KOAyOmilrpk/JwfqUzj2rI1CnC8OahHzGM7dPVUWaXypBHnsrDyf9q8Je9bYBVfZ4JB9D4jN4YINkh3wwUt8JP3p/csYOmFM8CKc/yU+x/eHx80uXeQU61pEePaT2ZNtwm0sc6IYD7ELyObK599FAqQXNAZEeQpfhvMCBGxi8ce5O6f4Fhz8DFKUtSxuvItOyZzTROZUQQN7Q7zdUNSQta+EfO8TRo96ROIu7buI9f+Xp7Zwqo43frkYTnoSxgMC6kvRO6RyUjfviY+QuwbBpDObsITOu1qv6pbXiSItZCKlmoh3tEbbSEQR+Yv8KciT51VEwVqFHwTmt40DmABtcr7h8vEDRP96eREsmaUXggugjtyvg3I1y1j4hryfCZyCMiOztr0ZrWnQQG5+uIX3Fzy4rR1dMfCey77Dvc8fWOyoQ52i0Ld8tuItbYmznyOFjG2Ub7GFVMG5eChwgkn4tJJ6d8WQq4Pu7j7hGHgqJEtdUORgS75l8Ar33wQThh8XasxUn9Bx+ZtAowelVjFky1I3b/IrhkiAParnrevVitHF9lQkRhZJQiDDPatFdWXORwTyp+A78e+kC+5+0GPdzCDGMIuFsKOCMNU92aNpTpxGOTRd2qqBOdKkLwsrf9ySB/y29HRfQw2P0EDavfSZA4aGDtwmy0giQ4saTEjBk9kfr2WGMFYSHLpPQl2rNOFajn5b1g/ahYlDA=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001013 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
