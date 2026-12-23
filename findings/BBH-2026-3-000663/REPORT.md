# [BBH-2026-3-000663] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000663` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `39bd948e138008f99871c7a0b3bd514ed1e545eebd51007ee3650a087e717056` |
| **Plaintext Size** | `1383` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000663",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1383,
  "plaintext_sha256": "39bd948e138008f99871c7a0b3bd514ed1e545eebd51007ee3650a087e717056",
  "salt_hex": "02589258475f27f35de9a5269c94142f6ad376c31c9ee328ccc28cfc2c773920",
  "nonce_hex": "75e634d074823d40d03fa0bd",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000663|2027-06-23T00:00:00Z|39bd948e138008f99871c7a0b3bd514ed1e545eebd51007ee3650a087e717056",
  "ciphertext_b64": "IUElAkhO0tcNLbazXU/hv8QxpZVkVGDjeoX4xXYg9RdTb0xFhecUzvsAgypjipqpXwxCP4il5v7UI5DlsL+ma77rPBZb4DpdGiBbpw6R3OC+WMTgHJR5aGwQbPqHnhme99d/jEwBQlebcyA46yfPb5xfjtZr1nF+a+3WAnPs/PnyHLEf3/n53USCY1TvDSX1kqt0r8SF4EHqjxpYDRruR6hVv7yqFdwaNX3iLnpZfDgFBaUdTUdFwwZXmwyxcsDdgXiN4r9LO5bL9K+giCXxaLW6jwHFi8JD3lq5npaARNV2p9lJQFVpzONrgA/wqGm1k4ueifJTO+LbeQ6Y7q9HROKYKTSeInWos0fOHMunrODMJc+qVmdQ+f8rpci1tHWUzOHuMRQ5S2xHEbBlFpWMuTVXdJn0tEDAS58IeErgDXCRChgYdKBFFX0zSuV+djdnuSzQAHj2rXHYEpzsLbIzcECNyJEJ+4JQGU1tFXc6dABG1Yg/yfLvaPLGGmlwVWJ1UHhvBZ0hRJxjoqo1MSbS5gEEyLn2TEPNKmuXoIYDXfmYY2eqEpOnjLfuBg8I6LBO3ukyVEgjQ9K/slyyjC10l2z/3ZQ7gZFoWRCueqQ8XizV7BdWqS/a+knQZlR8uvkN8iMD7twR+NcgO7qgkAOgLDn2QO8d4xIn9itkHALscsii+sqsySdLF4XAx8dLDr/P82IdrDCPAejKvBjz1GmYH5t3lmLTupr0z94uZhAj32QbMAUXO5P8aTzjoWdpO9N4yyXfe5yR7AiXYUtQB5GOlmDscHPmzkHEZXYJDF/2Ly4yyryV+sKyRHxx05kCoLaE9ajkC/sQmzoToyLL7ut8+kpo8LLHKUJWlMZ7+LfI3hVa0TwB9lzmAhn3IOG0+Rv7uq+6C0//SgFyECLDyh56eVzQHMU3Os/LQqei3wVs9NQnBGp8YnxisgCbJueH7j9zjtvOhsyIST60vGw0BFJ7D1Dflj/fd12pUQ0iDsY3IhbYz50WYQ8e1AGZFoh/BJDjjBSC90jomPetyEtCi1bxANMAo3kmGBaIghkZZl/06k30xunwNw8bFEUWTDn8kXxHbM9cLqFduuqzfGUsfhW6EIWq4Vla9b1e0jyhpRPA4j/3y4fmdZSOHAC+LWKPlQIE9NsdyZCEHaUGTHI2M6Us8JjAQP2iKuWVDQnxV6SmkKUly78cQNhwqCm9ZhCzYXpmMUE3dltDSbR67tifCAXhmkdulZK5UODSgqdkCukcO3d2BvQYTMdYHBTOMgQD9W2k9cbAwnmQA0PPFEgWRc2HjA/4W63hmEpFkUj8AlSiUWVWlyQ9/qT+GgbqQDYbNEmFuskYRhMM9yTuwgFMwwuxM+5gfijOd8yv4URd+nHtZIfNLOz+1BrbJ62fEs2qhD2dPdJRFb0defM+DQn7kw52SMSSK6ULs50wzgvu1im9PlfMZC1zBBGQmfXsE4MI5uq0jLijho1JIg4LwJH615C4lQd9OqnRVqJbCv9kJJD9zq4EYkMYj8Cp2qplZrtH9DqSLHK0332sbivj7+bLghIiYpe8TR+ziJQfvPqCd5+gv+0m3uxaydZCrznsXaTLOWzK7AFYoZjlouAR9FxtGNbp0H2DoJqRaZZC0YQiNKSL2HqxjXPG/9n0pmDQQVgW3B6cX4rVvewqfUpKeQ7rkwO6laKaJTOhst9oc6d5QaOejDH3zRFCjyV1w5j/6zIkbQFDJVq1njzUD4SfjM+4nihKh3s2W+LWn02fPvNIHXl5HXIPVuvViwdXWGwYCEfHuNyHZhUclePaEiIazkhF5ZyU99Rw8sspcDTvIFAm08cWcl1SVRHOqOMBuFDzfu13guDhlud4g2tQXA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000663 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
