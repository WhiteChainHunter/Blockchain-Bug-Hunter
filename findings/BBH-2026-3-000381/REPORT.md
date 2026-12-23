# [BBH-2026-3-000381] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000381` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `7d2a8eb43eef96f80da0a81724aae1c4a6f2fec68c91a49d4cb614bdf1e6562a` |
| **Plaintext Size** | `1311` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000381",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1311,
  "plaintext_sha256": "7d2a8eb43eef96f80da0a81724aae1c4a6f2fec68c91a49d4cb614bdf1e6562a",
  "salt_hex": "54247f2a1766ea5c5991af06733eb213793bd3bfbe94ea94fb51700c12fb10e9",
  "nonce_hex": "0d76139f0173866e28afbf31",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000381|2027-06-23T00:00:00Z|7d2a8eb43eef96f80da0a81724aae1c4a6f2fec68c91a49d4cb614bdf1e6562a",
  "ciphertext_b64": "4ejV+T3fQp3IY8nTgX3ozp5VJ1dKFyDzRy9mQEZaFbcRSX1TowOGKRu5XhNrKSKhdFvy/NDNNhy71I7YuRwjSyWMtAt1dZR57poXJe9k9a29fSI3bc3L5/hU35xrpcxFrL1BXLTR5jhogRZ3hosDEYWvKkvpH6Aj6mwv33dXbyNvJTaKo8fEibqg7RRgpK6BKU6b5NhlwnPoq/J9+v/6qHRxKmZ6UZ39rybmk+jRG3E9YbhJbralsTIYBmrhD2Cs2Klnp31Ycqx+xHo+2lqBg8zPYFFJ49+LPrrqaB+nJSHidJVE/bD1mfPNBcBW8YkEL+hsTRrBpy3sVOjV1Irac0KYVqiE8Z/IKN/eCOSmDYlak9zfw45UHGIkmyUt5zGQv//PYUV2V48b7loEHQuNGPI9ppe9RSh/OD/gBHR+s8B2BPqLt9dWFPLiOPtacMPMEtN+RElV3md5AuaS9k2Exs/sKsUs9RjBJ4MVyye40btNKU+1HN/QnMQV5MwVAbvcy4Yf0Xos1U2O6DjA+a8uqJZ9ZxFxBcp7LIfv7OUWPH8SIDgP3U/dBv6YBC9CZAdXx3n83a5UPWyHdSRA1JQXmIOeyEjHvTiae3CpEfkzynfehdnKy325QznYob4fUFVHWpJSL72TWTGE97fpHX4dp2z6KV7P7H76mfexIRhLOjnukv0aQa54OkH4AGuI0A5y0OSVhCxqp5yvuqfUfFzuHTgNLLjVjKdkgh05pgU0k6skwvkoqmnsk5mUc8jlBo8BkZ/TgITBV1Qu9tbZBQZ+6bzMJo3KwzOuJ8yKRrvEA/mZZd5LjxDWdFwtnUxqjnF6tNnabp0yl4RGebZEF1QhikykmWsODyiUrz+Qk4nht3Ezq9pLywe6a++9SYTGzxDglZm1TRiay99i8eZ+/ENn/bkpNF8ls+d3DXXDw0IyZ5w79EqPl7VrAjW9P3wA2CvIPVh4GLwr/d5kVVuPRrnys3xLS913fjQUVwrHYCEQlODNXru1USii7+SVUJ8mD2ezGm2jj2Tw+WhIwHt32T2mCjAcJvOaafDzNJItrzjKtItn/pmwWLMQoCKLDgbm1MQxqdJfGm4LBytpOvks4wKjTsDxKgSxhR94zcwz9zJ+So0MXepZALEJIi709Qa9qVadaJAd9ed/Xm7qCE5MeSxuKSGbceEywHgzA9XAGdIxKEwVJHZbwdy0/ODv5X/ATp806Q5X5AakYiFxU5zC5j05pto/iYgd4DcAEJb9HhmoczlDKYA1VWXtcPV790dDlGwa3JU6tMz5CFLsY90tPZ+bKXzeG0WK0HjtdVd6DFZ184VaPwADQZvDGBPuUv4tq49CiF27eTptMELnweip1JZKQflfNnCdZwd3FI6UT0FUp/v7H2K/je89ipEulneViMcj0NEn5owlBLAJNnahFaO0gpj9Cqg+RLgDPOdRg2u1dolVbF19iIPfOJWBH5sqf7e0/VrVDtWEWLlL0mJiNsWCX5yo8g0lRog4+Z8kQQNNVhlauauk/iqLLsEBgcI0wDVAaEsLXZqPBUMKI2aYk+mBcunLe+yIf76qSJnMsQmgRrIJDbZnsYIwB1eyEgn3agOHcODsTK1SQPGK1pvd1Gmyna96bCN+k4FdI2czsSrIFHAxUPEnP5fHVIDwaQHhJW6O/G03FVDlG2PPnHGqnuyxkLq1foOeFSVyjU8V+Q9CRlog8f80hRaTcf9Xaz22i2wAYBOq2redX1ZoB+OelivXcua/Y9f+l1Uc93Ji91cNzg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000381 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
