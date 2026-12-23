# [BBH-2026-3-000583] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000583` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `bced851f93f9e328984196caf19a78e8c87e3400a38223948ab3bbeecb1a7bd8` |
| **Plaintext Size** | `1291` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000583",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1291,
  "plaintext_sha256": "bced851f93f9e328984196caf19a78e8c87e3400a38223948ab3bbeecb1a7bd8",
  "salt_hex": "f9517c4079516e8a88a377a77126b07777aa9b6ccda7f2ce514b15b8bec03649",
  "nonce_hex": "dfb35d037d03455a2a7a08d9",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000583|2027-06-23T00:00:00Z|bced851f93f9e328984196caf19a78e8c87e3400a38223948ab3bbeecb1a7bd8",
  "ciphertext_b64": "oC1gjxDNvIH+LShO7Gl5j+L2SJ5xCNmjxZUTbkMdRJxQdHLloFCwMsh9blp4K9TvZTy2Mr8q5mK0Tf190DPwu352tRktxhdq0Nh20B2Xr8exYp4Q1jolX+umSB9hY/QSi57Na4Kxh4ueld79JjHkQb2UuKuvJvRrHbM3XvurPYWsg5dCLWQ0qp1ktGQd4DBZZNa+proF0MrFrRKtbCQ5FZ83Z1j6dsomHdIHEFYiszr4kdtVcppXifOVFmoC9ixqx3PnqLl9n+Nh3b/gs2Dvl0/hJUrAw1jnhJRyPIZE4TpagYwM7BVSXw5CXHDE2R4PcHBcJi5tDq2iq5zOS8Xa6vVCTyWik3qXqMxO6mJQ12+zLzDF1slVTLUaKf2/0nPTYTfoku6iefRAMPRL5hBDnmpw3Vu/WQw+aJpkd+OjUuTjo6kCutxnUivrxSym9ZssUTw1h7EfNk4iMWJ9XwofvbeodQHCkoruuAJHq0DvXBQwc+kzikidNz92TyN9EPVL5sOoVy4lmGVqGVCIM+krWLtFydXVArVMWkgGHl+bZPzYNCL+GxU5pAfafgkxWKLA9DaVsQXehHL5yFiYIIw9hjHW+vMNRjK4wi0syOROWkcT3m8TIcS02SPN1l1trMvcmHQj6Er3OxH+PMmwb1vlCUDlCe4CVwbBrw/y1T1wxUZXNHWpuC+LI3R+buyHjqGFztlMVemTKXzmeqKnJzt+v27/cUSbXVII1tqvwTJjaa7vUbNAZ+n2uVRpZ5r2TobITVJzmCpdOVD33kU3yfOBzyTlNiUAqEaBNTC6h0k+0UuT4F/FVOBTFTjwFP8xBZqN3azHezX5hu7yKxRxrAARVeEOIoJvPJ2Jlokv81wx8iZagl/zzTXKXSLc/kgX2I4IPYqLnrBtVkHhv2k3GGwSlL2w10lIQxn7wWwOUuA3/ahesQ7Y4jObdRInHfiD3YWXr9NC6nuh7UN3s6WGpkVDlkNgwj2Jt8NzmOfLl4S7yEKMM6M4HBZ955tyqGhLIBtlIDTltX9743CL1IB9BD6SBWAGHiNMaqedNuCN6HjSODHodSbW+GtSSs0CmJ5FeEIyqo92hEtkVDxXzWu97NTI9sLv3Pl6JaCC8sMFWtCAEiIGPeMJqcGZH4oFEolIUvLzanQIBOieBH9YJQAFrXkzIbdi9xdsR/fNGEqYnlSGSBy3hrCZsIXhKbQ6zO03tHzhmSaA/lbyhnYQKuStbh03ll6XaV1sQSRIa3VkzOZiCwTAYfx1KsSnfRz/A5VxE/3p2hvG1FN8zXQJCO+DyswOjmi7KPOKpbjoInYft2o45bLj1tq4Ts3dNQP/s23FxbJX1BJSjgTWRuCaWe0VQpZx3GovScpw4JFYjOa/COyeyhHJSw+qBgHYMuGYF8CgrHBG1G3QRKN22TonbA846DNUKyx9aCURh562lUNYVgHPmtkybZdcsjWABkCyM/8R79SuXEPJr1NNJFGfIFJoRNXNdlCXbgjQgSGzXN+3N2TSLImwf8/FMy3UOYiVTQcZkqK3KMfHXzYIJTN0eCy0LdVK6sZtx+zv4EV6QhT/mQeqsApSUl3UFfXeeiTE8H4ETO20rpf3FiBSMf0Y7LHPd6/De3G3GSJbEL1niGU5pXU7YTtx3jZ9aGDF+Y/9M3Vjvaos3VAXu3wzEEndwowiVMDwN/0yiilAZEyWgRfPN4ODcsgXHuFzkaajCJPjyp3yZk8ZBlWyO274tf6zvmU="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000583 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
