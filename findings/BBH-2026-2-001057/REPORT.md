# [BBH-2026-2-001057] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001057` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Embargo Window** | 7 days (Sealed `2026-12-25T04:37:20Z` -> Scheduled Unlock `2027-01-01`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZMR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `104cff70a9b51dc663afebb74f0c10126569d3382fbe5c878b6aaf48cc413f2b` |
| **Plaintext Size** | `1405` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001057",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1405,
  "plaintext_sha256": "104cff70a9b51dc663afebb74f0c10126569d3382fbe5c878b6aaf48cc413f2b",
  "salt_hex": "cd9ceec651fbd20362dde573efcda1eca6179c06f764a941c577deb37eb1ff13",
  "nonce_hex": "d64a4e47696f403ff916e46f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001057|2027-01-01T00:00:00Z|104cff70a9b51dc663afebb74f0c10126569d3382fbe5c878b6aaf48cc413f2b",
  "ciphertext_b64": "IoJKGqP4BvC5UQxdOyFNYNeDA07xh4ZBA70F88OPWESyMzBLvK40/sKNntjmw4sutrHVkE+znUroZU+/zGSdBfMFr+3vkG4ZbRDqOUSLrRrncVGnETrpt3KXbaoE6RIF82ote72UG2VTMDUt5KWVLrfmgmX9pXc8Yo50yWT/IE0lYVlBdgxGtKGVTAYGnFmGMVwz60gO9rUmKTyQuUmyonT+WZdwUK8FMxL3Lop73Noz4Ea4ECHjNAXzeQEFkMwvkgE/O9j2wpmTD5Qx/KQpSdWN34T7CM+b7mvQhH/DF5yVmZ/sPNdGOVcRa3Kzjm3CU5MQsneiIbFSoai+xEB7DX+tPeuCOotJMOimR3aWkzDCLe9o5Sf2vCYVwqhANW0ayZIU/di9IwhBVatX6vGBt9xe4XJpeDu+WsfYewU2Y5MTkEf4MufU8oZPFcUirHAKvn2Uyh9S5yp+MJdmtpgOELsDZzGqY6kSyqxOGGoGnmEqquNyL4tJJG4lcXMuOG21nKV+v8Bh2OMXfUy1XNjpka9Cc6gtTc4qmtH07ltaAxvlkPJDuY5lk1J8OWMK60eAh+qfGCoom46rRLx1L/20xTjwvFny8f/Xoy0Qb5zuMXXGHRyIAeSQriZCGD/kkk2CFz/G1jxgIwvQIOKT7Mi02uiRJoK05dZ2uhNdlRclQZRuDtLxvm1Q/QyDUcaYJrPC1QdBuHvrHQVIIBkl5vupxZOFjzQc/Kil643T9lrHtOh9yAYz/BhnaiN4I/cH3HMNGSGcRooqtJfQAj7Qx0oG/EMMUziyiEcazRGySZML5qd+aM53a1TF4g7cpipE01M5aK7kdFUIpgnt/jIwXVx6nglm5No3Yji/IyqQJa7Nq99RgtFoLqarzePTAhM/1ZK+cfU8+hpreMw04uKjZpwLhqsmIUamt+wzLY2PE1/jCiyQtG1fEyTJWaxbNNDBx4vETivJg2tFTw/i23tv3fpY0t0iqMGcqKujX9CrPRHD2N6qzhBoZiU/V8Bc6IBcgevoaXMKjDlggSTt7Ha6tkr98vqedRNDYTz05WAETDXn17uRtV6I2emCUwUvfvE0bKM09q4ttZ+V4xGk/MLEpjI4Sax9F2P3dnM+HG4XtexJvNhKCkcY7oxHhjzaQRkpaDsNjwAc/0QBCo2L9Q4xPAPvRemjzaNrDg5RdVj8kUwdW91oL+QyWXUEeBGDacBh/P/WmaRQ9cqI8xe3Ph5q4qs32flwrJ7xuSxlBdZupLOXMtqUat0koR1HnPtcVH9Y745Idl757D7cGHkTMkd9TNSwH43n+YONuoIJf5GcKZP+zfbYmzfEk8jws8UTB4QR19dGBUbEYJMv/ByhbZlefMUR9JbJCqccvWSu5dsYK2YqDvjXfjXzv3ISRSKKTcapIphZwtNZy8dCqJdAs3MiTCXBy0Y/nO0FXG5A4c4afj7GJiNT0fyypoEb2nH25G7A36PlLAGnZjvq41uHEadjp3UKS1QpCFOO3gbYrmbq1+Sb0y1gqSGCn0mBEBZkwsWEVKyIjHiK9iquXJOnxE95xb5Kpz6XtiyEPjIlgwrmn3+fFLVr66QEsTTyX8qV5byrEYpV2uMR6oprinMFwR5iV0aSVZBIhhNGlirgL0eHaRyJK/G+w8u3XMphVK8WYolLj6cuUS96vedNMO3RcOdIWfoCGZb5TmQqqMQhNoaL72CE6QQzXvZBP1y71IZahpAv6KrWZ1pB+8e8M0qMwSbPCwmhOSe2gLTcy2dGy7ab6w49bYY8QFbKgwh1fAfurUHrV2i0fZcm7fNFMF5T9YZ9mpS3U/rPDms4pY04fbFibaa5wIDh8zBAhrs1iT/HXDUq+LyfjoY596A+Hoz9OEg3lUSKRrkOAj3v3cu0nsDm05s="
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001057 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```
