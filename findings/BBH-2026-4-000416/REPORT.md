# [BBH-2026-4-000416] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000416` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `17ce3568a1a18b2522d819e569470f85a2d8f2bafe9680af5d6a79a8e54c56e1` |
| **Plaintext Size** | `1146` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000416",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1146,
  "plaintext_sha256": "17ce3568a1a18b2522d819e569470f85a2d8f2bafe9680af5d6a79a8e54c56e1",
  "salt_hex": "203a511fb1285d704f41a3a6533ebfaad8582a1cf65c062659e22931234bcae6",
  "nonce_hex": "7c363b1deca75b1faec3ce6d",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000416|2027-06-23T00:00:00Z|17ce3568a1a18b2522d819e569470f85a2d8f2bafe9680af5d6a79a8e54c56e1",
  "ciphertext_b64": "YoHg7wrB7vW8wphARdNIDeE9ZQFlBstvMsy86ljII0bnxREiFgdpxCEJN6qBZjcqMe31mw1nRM5/PlWpUMm5nEwt+HQ+kVJuM9j6EH7fhlh4+p22G58T8VF88u+REnCQVgiVOfTP7hnloq49flicBQtCPT2LfJVSBltd4/CMvAcNKsKQqJz70iULfgPF1Uy0hMb4SWjRfGqMQimmuNb2beKyWYdhgQlOS0Ub0lHDoUa43o65Le95EUluvEVCcMypQJaci970B0rh/lyMj9OuEjrDOtVyTDdhTDNYwn4pZO2EtROzy20m0mT713hNQLc8IQitbcWCfs87xw3k37SnaPvU//4jKPTh/edHv194p+hzJGGu2ib3gp2/QHZXBdOYToeBAtU570oyU2Wbb1UcH7xvoJ/fl4cnFW7wt7Bjmp+/KfnynThWNNqFHIWyPIdsE2DAfOj6kIvjBkDgi8wsKIjW5jkoAYNBeB86nu9mcPgM0PzXb7u4tQV8ORyZ8vp2cWPid28CJM9JZj+bUe6BfUxB58btWk2jkpUlP/pSaI2cMw6QpB2s3A0lMwM7Gvsp2+AOVXsDVouAc11ttFOPvqu439hksaMezULIUCLX3PXz3eF0Lmnz9xWZKP98ru17glgbP7+XQ3G13mTZQBEmcDpOmwmB4UkMdvPQ479XGxgxVFyzYDuYZJa0SWef0YxPxDENzEgPoiJ0EB4cm3coeDsR79On1RhZHFStlB6yz77k3k4v875pI7gvjTABFLuvo1krcE3iy7SDLWYCLwgL+0BIH0EZ8qlaZhjPpUOI1OO/wPA4YJqIrA6t8xACkbvirnExTEWH0dAJCzHUXhv3NZN7ksMNf+7y5JqJ8H2U5bLVF609d/xvy0wSocYkJLzJdGvK9tXKEF7xSl8wJ1RHl76Za1zaxjVP0VUg0RIyTUkXwTDGNCfMNDk1JixWaGkVxRSR99+TVjjZGVnch7JkRnZeVD40lfeYPCBZZw4viZv8bi295dDJD5wctQBHy+8Gd0+0+6Kk+reqEFvZC21wxoY9WY0JiEgEpwY0x//ovEb7V+ijv1oV+g7qhABOrcnVJbGHdNDFau8KXu7A1PNdEkRt3zv7WDQOSv7QyARn5Wb4OHt5kAVYiRwmEyF6gOypjxWeOCpQiS9BOYJ9NFmO8lKe4b3OkzZEOvY7Ad9OW9WbcwitYUaPoVG09PWjdaEVO4srUXbf1K9Gsf0h6OnXtj/KZJSPefVJO1HDtVksp3R+DOlsZZt9AykJnmDG+vD5XSQmt6F5eK7tsVoz3HEBkIBYoz4HscUeMEJVWynbReGdX111+RcFhT7t0tWjfAH+cX0bY1XQen0gq9Hva+kB4uE9UQlk43v7erHJyMV2C+i7dg8LOPoaPZauE8XUb0l8ormGv3V3DZBxNI60GMQ9S9ReA9YO9T+q4weMM3CkFGtBev76KHTLK+pu8IM77vxy91XNWimC9HqKv/U+TYOR8dZ1wXO4MGhToUD9q1YSp1yW6rn1wXbond+oEPwpPvecgEdgf14S2iaK3A=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000416 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
