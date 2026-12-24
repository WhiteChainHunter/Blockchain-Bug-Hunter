# [BBH-2026-2-001036] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001036` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e5c55205c51b795ac08346db9105a15cfb406d5222ccbe73454c3d842c3ecb87` |
| **Plaintext Size** | `1415` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001036",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1415,
  "plaintext_sha256": "e5c55205c51b795ac08346db9105a15cfb406d5222ccbe73454c3d842c3ecb87",
  "salt_hex": "bcebf1aac6aec3ad17855d121ceb1992fb9cb451427845a338d33a187f9b61de",
  "nonce_hex": "84de1ce1da76a700b51e39e7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001036|2027-01-24T00:00:00Z|e5c55205c51b795ac08346db9105a15cfb406d5222ccbe73454c3d842c3ecb87",
  "ciphertext_b64": "Oc1FK8RxUaRaSPpPD2WTsuxXROiic+GbybjAWr7SZQIyUcJlBqeCoG7V5lmAIFd/6n/fZLHlydGLh81GUVHSbx4pB4msE5B6Lne8UNyP2DWNjbar81E9h6zFO+wPTyIYHapBYrdQBbcVmigeyLGpsEid7flz2zXZYdrPeIMbRqGrT2cdJ9wT0VKKGOQg2cnObQBzj9RHkWigv/X3ifXnDUePX/1zyw5OPyOfBOklPEq63xbrLZOH2C063gf0/bDePgHMlZ3kKdJhA9f4ANiFJ8BNZhOR1IRtTWgbPOsSjdUMz632/sBZW6cYc/vB56lFUQJpAIQg80aeHCuwo1WcDnTQcMcDkFy56Hf2uHfBpH0j+r0vHBkMx0AvA+qRA4KdDGJzcCeQOiGo3K5WM6U9O8Y+tBelYlnnWEatQaMFMCTji8/LFGB8ghBoPokc2mFSHzm46L09XFCqfBVYEnv37AMSC6GwxNKWkHe83reSl+7PPnbn5AvBZKAduVcJoxA5suRQU/15UgIfkGOwAzg1Q43iyIhHBen6Y1cWGgYUaBKTxwnWxIEu0L4ZaAOHlJDEaS9A3m9ncaZdrUdDsYA4hJXmDhhpub+L31zAjWe0qFMSV5ZZGICR/+HDnwQDy7jhD7ciTGYwUF/0yVWeFRFmX9nLVXrfvJLW0/GUDXT+H0W4n2rzuPwXTOjjSx41z1mSSYGgAwrNI6sjoeXdDS8ryzf4V7AWV+Q1jHzHiYtK+VJkVxMQdnFefrSlIgg/CCWzaV9O1sGIlR5vfZZaBC/rnXfGsBLoFpMLCopPMutDQENl30nf9dDa8nMAOOHFE5NHp4JyPtmqN5ILX41JCFKicqsemz1NYztpmQtOO0Qd9thY34tZTDGHRAv7xHMsAgshUPst9xw9WvZlCyWQrsgg14DNranQxpvvUr/7mlTjbdUAJ9KcyJ0oWemTZOnQ+YrtbWr+ExNgwjq5f1KSCzUYqFZDSjArgd6c13MqneLQRiqhf32yxF1zxm7L90WkgJMDjPruzwrp/RiPzxRVZatTMpJk8h6HpZmsT62LzoE3YtBCSlpY7cQvAntNcCIjETE3x/g9Q8Jrmz6zbDlSjPxywyleit09g0vIe8En8tnDm8PXEg3htFWqjgNtRmUxjrl0h+wjKBtydf4XjJn3Z/kzS4TDhgi2oiGY1ixAXe08MiaWDnMBYaIcgKEZog0TXBMobcMKhrdkk7fZCtRyYtSwr9CjAJzKZtg03imz6omQ2ioqeRbf84JypktTiT0LnUc5mqCkM6h//zKjob3jXKT7jO4qulePxsjOSQjnchrHE/ugWKYjRnZi+mPRnFTZPVDDhZPqTWQhy5iMcrUrzJ6hnv+UiJLTCxumGDVCZyC46Vj936k4NnvDwW+HHnSAG9Lhfu9gbwRVGo9Ie+XrKyHItaeb2YXHgju1Py07mhvFmbWdhyWAxEKYdlZG4FhxiEDkZdZmdPagTPLoaDDTJe++i9iIfBnR1rw8fPQhFJXpSx3g7zfgkdUozBL3nlbhE7qJg3n0XCSjaiLJGyFzb5K7VvhLDWP4NU4/e0T8R3RTlTHvHc7VCdGLcctUFQKht/IKB1Qf5DfiQd7Jo1ZlG+MxvLtTeBf+5FtLuqjAt7zvNJVxX1CWX/Mj1n1e21m9o4M6PwGY4cmYz83jnjmD2SBokt4qvZKvXSX7Y9r43jz5jIfTocCd/UhyuAdvM2GR5GxTeSOlaPu6V3tnWdIT/7CNju6ZxW5TcbhSQYrNFJJzau+WH7JCeYGnkVgaKX3HP/m9znvG72FeShZ/NcZ6fa/jeXrCFRDoZu94gsKvtIHA7gKMOtxmACNcSPhn7wItMX5kkvzE15SY01q0fe8OkglLHJtAGXelQCZTTk2HSocFBEUhv4/E+ylQ"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001036 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
