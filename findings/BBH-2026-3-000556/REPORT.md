# [BBH-2026-3-000556] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000556` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `aac4256c5887209b2458913d87dacd74352d8501cc4941127c1acb05575ea64d` |
| **Plaintext Size** | `1223` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000556",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1223,
  "plaintext_sha256": "aac4256c5887209b2458913d87dacd74352d8501cc4941127c1acb05575ea64d",
  "salt_hex": "ae6ee32d68775ac19cf9e0499d30362a296bbd2858cac7e4a1a8bdeb4b9e967a",
  "nonce_hex": "3937d0506f78a30ac66d9707",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000556|2027-06-23T00:00:00Z|aac4256c5887209b2458913d87dacd74352d8501cc4941127c1acb05575ea64d",
  "ciphertext_b64": "AQEQhrb+UsxpZrw/uMsQLlUzLHkaYxSFN2zLZtopolqNoLMr0FqTXMK50uUU25AGkzFcxC+vjzDUH9aVXvj1CMd4mkf2gceyKtN9XU6c9JGvLr21/bTSYZVb2HUM65N8pHW+tDzp6b4Gikc1rzhwpRLy4qSqQIEqtSkZZWvqzv5ukFl2shbz67tBjsUrBOHxTh0IZ65/fn83ZROAgT1zYRSTgl7/mQAkIquTZkywGX6K4Kf8rw1bghtJvkBaw1kZyR0Ro7KvLmSD2QO3WFcbMEx3JaaH8FZRzmxVrPynheLd4Z8Vp/cRZ87mH2rdC8akBI+moIdWGx64m4iziLCuoZld56ahTltNRuENNzqFb2FmxALPzYMQaAMsN7qA9nhN+GAJ19WXQ2TRapAfT5v5Y8GfFSsD8imyoA0Qtcj8oO6r6HMlOxQ5q12n+shZCGTun0KR8gV2o7LcAHNECS0Wlquo7CzOI1hbGrVnAmNCcNV5CqNWW8iiy1ghEJNczaMLhafLBWT8YPowdTOGdIfHHeZxPGg+CZJj/CNvIg2Xf/6iyP8j/mu65KHdz5iij1bogJAxdLP/yG/89eoABnPiYMRl6XHfZaEbYnjGv1RNDUnSuwq5NdJTWCklMxrogqjRPNUuJi2ZhjRIObL4A0w1xcwI1ST8F7imQ03CI8/4SK7TWwCOlhevja0K0n2ilSZZuuSKDg/jBYvtW4XgC5Ucgpl4d5ZLqhqJc9hePwG/T9sJ4kZEbXiHqKv9wZz0HLO8aUgL10oORslbIT9wZBfTXiv8LxBFfK6knKOcC3nCw/lLPjKggjYOg2gA3lGl9M9S7oxqOSIccOz8OjOqR+wb1GV+2wCC87AiZzR0aWVhgLXBJfFNL5oAOj+rf+6h5Umppo0ejUlvo1Xg/XJpIiFjrzi4pJO8Rgktksnz4bOHi9S7k5EH0Z+9OntXW//S9H0j3hl0uqESsH1/wislvaR5nfw/BXHgzONNMeXgX7Ya4yXR1n49KM/38yEzzQMfN1x69aY8ApnQ4J9P3hxe8+xrcz4u5hcjrBPybxN5Y8Bbv2tiqZiL0rW8mbtOdwKMQ10VvSTfAvBwMpAED185GU0a26XfirOl6oOizft8G8bOoLqN6VMW2P/Q4cgzUFFJWUlrFr9IF73mxgrYKi7E0l+IlxUMjjFi0jF8W2aM5oI+z5EfSBMQdMpfvmCn7Rxwa507v+SHhI9k3ax5NEEXaG0mf5Qw/CM776tGjR4y1AMlTGI8qHVi/GYjDKAAIsK4D2DvCqTPOf7pzGa+P7Z4xr2hPiqL1LmWpAXevSLCbG/X0DSLp6Hg6FjV+CB2fzP1gIsUD2tSNj6fSEsUY2uOviQRhQkVhErm1vhiCzTCLdpBEmFuCO96jDkAvwbkeNxGy3P3aYYoqT9E0vQ4WOq0i15gWXMci23MRfPpC+eOZB8ZBhOtjZxZCxk5uq5jz1tXFO0MSKYBxYcEYLKd4fALly64+mhylQpzK4SdKpZDYBKTgfyvLntlvxgVQA86qrKil5c7tr+sQuwx6VvzdYeBg9aqiZJVMH3Dp0+YYgwqjAInv6OUdS7ly7ry+DdWegm4SV/Zz7NcKB64CK4BWyzpWeHT1diMdZ5PBK4ezig2p3sfhdgxYxKsUjLD"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000556 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
