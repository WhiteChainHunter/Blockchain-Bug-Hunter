# [BBH-2026-3-000634] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000634` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `99e7e3149db9bfe3fc0f6806ea11f7cb7c57b505776bae7fcdeac019f3ed1029` |
| **Plaintext Size** | `1322` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000634",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1322,
  "plaintext_sha256": "99e7e3149db9bfe3fc0f6806ea11f7cb7c57b505776bae7fcdeac019f3ed1029",
  "salt_hex": "55c9e5519710193d62b212eef90549ee05ac1176c3dc0d0b61ccfdeed1c63288",
  "nonce_hex": "79b857bc99b02b3dfe2a3e25",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000634|2027-06-23T00:00:00Z|99e7e3149db9bfe3fc0f6806ea11f7cb7c57b505776bae7fcdeac019f3ed1029",
  "ciphertext_b64": "lLne4x7Gztb9zTqvpJMM0+8ANpmdIeyYNbHH+1CdeEC4UTvjZ8YgU4m1Kf+bx5du6ZeOdK5XfCIFFGTWplXlOFxNiNVZDW5orZISfWpnA9fl7yq4lDtOTRuOoF+7OaOhq3s3uydKXa/9z7yBLz4SIYF+49A/3RJ43OGpiiYrl0Kx52KDxKpsOSg5PM/TuX0Z+Z06Gd7NvTK4gZaCs5u7/iDr4PHAhhDwrNbaix9+4ZAn+B5Y6xBW4g8NM4+241mjQ2xxD3liual2FW73WCg6rvbZPhscksUjIRRV5PIZUH2Y1ZT/qe1RC3PpA/0xvtr4+wABlY1o+S9h24AWnQ9K13EWvdERFQA9M/AMGp79KvPlICbajK/gUI9rOtq1wKG0gy7PdPTJ3c0UpDyJAZxEZf1wvqFoNDGJTvTaw2HIvp/6izG9vuSGgBCiRQ8nlJ87qE07gjSBVXGaKy1NbzHGz1j+Z71UxAF4JxXTeeYZvLJFTSacyWA794K9a3D4pvMeOsOvtKzPQORZDu2nxC6kN+8NBimBNiklAl9duFprtxg+Keu3nXlVK4N9NYwCTRYLiP6wmi3MHFW2lgE73B93Bam2UPzAZC5M3JABPko7GvDlB3g621E6y2lROEF9ow0utcXZVNayAh+nFl5YaZJmdG0ewppcjf0y9N9Nxxrb/Wp0NSocvsQP+m8JmTYWVsejcrPqAkiOtr0kMJeqzoOeKdMc6MJOIMkcDmr45eB93wM+u4ADplzdlQfwmjqp0fFFS8P/njbd9vROTlbUu4tcLVRNT5NEN+GNZc3iqkGyojak2VimbM749msbpRipAwL1GmTYrIH0SF5yKlN+od39djKXl8pXinYuHL/7y2f0zfgTipJ0Z5VIsr55tulbwCIzkj8C3PjJZYlzQn+dooCNZ2INzZ+gwW7PbotvRd2dY4RcxRYkeJ+GJ6Ruqi4kIZQJdjiGvhmcGnmXDJY3rziK7x4SBToxp9Yeonig/zCBDkBhqbkYNsZJrXC1iF2nUac9P0cVKy9jfAPy7j++bUnITHHgOVCjOQnwmNwh5f/93F6EdPAU5+BoXB2PcieuVqFfGOIaFLfA8ysqT6ljMnnEf28/Dp5s6o4zeuIpbUBXGM+9lQMkFjB9ASRz4U5P1RPBVSXS+m5v0D0p10gsaZa6sbMYr9Bxl+Nlk1L6TIr5KYGpe+a/Vpock4quGJuxyXT37cTyHHjNA7expFdOL9toOBrYbysGRjafq8EIAKfASuJRSbCEopKGlYBn5DL7kY4p1k5JqUzpm/iYT7LJW7rASWRC84WsRK9DvE9YC3NqwwdtorfFOCBI48bbqWClLjBFKJ9JIjsHUntCr1SZqQDrJoQ9FXyngaugmZRA6AWQqZoMVOX0bmqlVKfaiG3sdJhfodLyhddBGpAGg/wdDv/psxbAzYUvEwoI10SnvoqgE1dLkYCCok8IrczP7dnTVvn/1WIrtb+BoGZY5SvLQFjEbzpzTV08XIC3EBIMVHpLQNoVQv+tqd6y6eJB2+UtboPKsFAY/5Ru+xqPwBDjdybwZP31OTTnGmhKd1lSQQn4OHoK5W4WAYzKDkRoco3cmQz37SHFYWcLQ2XSxl6c/w4CTgm3VWTteCG2U8wyiaDe6e7RpqawV6M3yvnDEeohmF723oNG5cpWy9ORidA2teXnerCutNX2UubhGKbONMXW7oTYXD/2hVHzaDqIgVwEDMhXw0VztDEEtTnPBBYFA9I/8rOzUlpmS6+WOLHKn3w0eIAeFejZYgYikTMX"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000634 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
