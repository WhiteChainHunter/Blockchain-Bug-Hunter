# [BBH-2026-2-000367] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000367` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `943c652daed863b1a0fc9669f70131e792c50882d082414577a63e5dc2e25676` |
| **Plaintext Size** | `1306` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000367",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1306,
  "plaintext_sha256": "943c652daed863b1a0fc9669f70131e792c50882d082414577a63e5dc2e25676",
  "salt_hex": "bd0d934205045e4ff38c54c5fc79f2c114f232590593fbe8576cee3cbfb9c88d",
  "nonce_hex": "bfb8ffac2cfd8a5ad2bbb964",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000367|2027-06-23T00:00:00Z|943c652daed863b1a0fc9669f70131e792c50882d082414577a63e5dc2e25676",
  "ciphertext_b64": "VK+mOPLIrNmicLj7BJq2rxGld8UlOYbHgt95Ao+bZaBQndYSEBwaaU0o6dU3K9Ib4GI8YJ7lJQoytPtFKKA1JnZd2gb+qfF30r5vzx/eYV42D6Q26zVUVqmVRypHq2mW5kGRzW6GdlCM5buOCOUMNWT7Z9KMkzESwlo12ZIO0z3GH8lWdg4UcACU85P/7i2tJWehQhgnpb5r/pSNfkZ8zZ1Cd3fj9eft4+vgBeLmNPY/nHuXoJ6sEuJOVfHomLlAxWRF4rY9NTPwFThK/PoI8ixGvsqh+hz1Ak3wNZ3G/+pcUfjbv1h3xs64vVyV+pHgZ+VklXbui2mxBfgNbS/v8urw3er0RegUrDdw1E/gNitqrn1Gv4fbLYjasZTweU66yNFw5vYIk0uBlO3on85L/UxacELVnHbMJqu6PGBmbAJspuy+JiAsT5zay7yuW1YAPIth0c7C4KN55VarW+TJt6AKmyirt/FzyGq/HEds1KtLUVe244BA0kmkEiZ0e6r3W6HCXvC6dgKMbsRf1M8eJknzKQ9N+FTAdFLmj1qSxfkZ2R1kXB2APj7dU7Q5lwyLg/Ml2cQTyU0IH0U3E+VpMyesOXYf2yM/WgGA1TSncumdDx34SAvchZvL8kslVumJJBd3ejUofCfYGVIwST4iSTs5BxUCDqDRkZnfH9wcmAeCTvPcJKE5PECjEgFuN5WgbVMEJ8+9z6kK/JzcmvASm0Chs5iWw5G3kW1VtT8wLHFQxSCrExl4TeKao8MfBJiFQE3Y33wn0DuBxbXIQH7HzJ7jhKyKuvJA46pNhvfQWL3Iv6b4GRmNlNXQrH/0iN9UOMxYsCRpUs8M8VFBtzIfVIU/NTB6tasoJIW0QUVCVJ1y9DXhgPy0iA+ddJVzarx3CqQbkce3SPUFROfqT/DC5YBzR0VqV/h+IdldEQiHbSXQiqPp+ykWJ/U7XNPRkjNy+3+v5+ybyuAneDqEqep3CQp0e9PLyZDyMWSEd/4S/VGC0nmakFKZdhFqFy9krVDkUei0pPl8JgGlsKBiBCqks/0k0c+PbNH0pg+cf0GIrytyn012caC/td0/SyYuuH+Vs1aCI9ripLA/EJqRJLO94AZTbfYCUqT6nV/KPtd8K2HEZITwrgNUChImw3A/VdO/OLF74DXgVxEHFVS08bU8NsxdKEjcHELdLjVg/5YqYSjgH0Li8o2YSNZPDPx0xEe3a4xXf5WKy/+k1t0QFENTcMR9MMgHJuyH2kIZOpqzJWv+JGAS/6++UIL2S7/YsALsgXxqoE6kSm6A1Pkm9piS8OPEQQ9w5uATWzgMyr2G8AMNe944Dss7zm90HpisX6JZfouYNdcV680VoaWrz/0VUXQYuDYE08GZfVBz4iHU0eAl29nXXB+q0cp7/m4KZfTOX4W9f5+yAmJQDth7GYRyey1nVn2LoWuZ8ql+Oqkf6pBcGLHeWoi5FleKXpdHG9kwneSg1CUXT55R0D1urC85iEaFb7SpCqVJAOblY8+keq9XwrG2C24MPR/IBTxo7+vLGetrS1rwp/P1NdpDC4o2V04H10Vy6l9Tflk+DS2WeSCKDc7XcfRXVC6zqwgA5yoo8UkcriEXnr5i0EKELprYO6oUcKK0om8N+wJ1JlmUh+1+pFr0tICS3RQjKJDPLqGVfYRP1OpvQXkJug5TZ9R9rmEETxNmlOEyS5AR2cbc/qrh5e2fPAn3LyPDKf5yT8qeL8v99+3hboEQf4UDqB5YuHHBjzJc2Zm8h/Q="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000367 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
