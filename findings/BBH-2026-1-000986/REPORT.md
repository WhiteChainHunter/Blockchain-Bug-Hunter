# [BBH-2026-1-000986] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000986` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1f5ebf94f3fae8bb2613d90fbe9d95f426b4855c7dc60d04c14c577288106a66` |
| **Plaintext Size** | `1422` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000986",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1422,
  "plaintext_sha256": "1f5ebf94f3fae8bb2613d90fbe9d95f426b4855c7dc60d04c14c577288106a66",
  "salt_hex": "00931ee9e74682c744152977881c0af06a354c67c43ee51777cb0d54202c132c",
  "nonce_hex": "fb444bbf30ea52ad0b980965",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000986|2027-01-24T00:00:00Z|1f5ebf94f3fae8bb2613d90fbe9d95f426b4855c7dc60d04c14c577288106a66",
  "ciphertext_b64": "4BM5UJHEZdOtdteOkvqP7eJdXtRMpxtnZhIWDJNg1xibUHfMs8HmR1Frv1R5Oms1KkRyN9hzKzEnMKRqJ9y7LDipiiNNA9OnrYhE+nUdZ39jtfoVkZhwhZj2/g4eM4NWclwSe+PFU+g4go+48mqTHoGF5F9KxctJjZnvLmS9fvI65knOOZj612e5fko4Kr1EKxUDla7S7z9i2D95Hav00JPXEripMcdsRLjAhNebI0+HrFtZ0L7X3yVIeL2Ko3H+2r5/rtVfD1BH2zMfE9h+6IcaOlsi7nyOx7DJ3xi4SSBqRM+pYthqTxSIqcEW34fTBgVi/UxpOKQYSkuH7T9b65sGKcRsQTLJ7I+gDgMn9Xwr35N3kLcTH8Ogvjr6l3EjCA5OzA+JAXooAxFMLuud2qh5caxe+NvediQUrwlV8y7EikqA6b+zIxP32We0aDyysOZiWlG3CB89QEH9keCk8r+lTAG81I1LgdHr+9aHTB0DUgxOogkVNdvCQySADNGYUKEXISz9HlhU6EgZSjUp8JmiKJ4kQ8BZmzUpFduHsWHptYQf9pBSeRHtG2/YzZQM3xGwcS5hfVAqK5ofpSfiMyAUPKs+KVCMnEWYnoPZbm9bnEF+63pH5enu+kkqiEbo4zq281i9G2DVKe3u+dK8NvM4JkeE5f5E1xKPlRGeSeSt6Hhj/ipOYBpJa6wA9N5ri8m4vfHfhpuXsgTAKb2wgA1pG8WjpEHlhIuagPXCS+shtLNoqW07PAsAsJYbZhAiGMzzpB9cZkckGLtN2f7lQFgXMKP8+mY4d9+cWApFMHEc9WJJ+EVY69l7TRKnUf4nj1+LWpZ8n4abMqVqIxPNYUccE3gmGU6oBz0RYt2kNKdCKdjFxTH5wvm4chbrxf2gvyGBiK0flX8Jpm3aTW5+YhVA4XitXC3icY3EWBW0O1H6TDQsT01t8JIikMFnW1liiJLXXLILtgAc54TbFUIUkxGTlmpBbUwPeC3wF6o0xkf0vP7dGYuvEIH40eSqb1r3NMbPOQ8XcSoP07vzargHu1Rao7xL1wNHID+DdHxw6ClewndzFf+9JlEHjyDS4a4qKk280Fm9oJRPTLRVEz0UmDoNZpyFC7KtXYd6S7kdov8XueUgOMlDtTNLBvJEJ5lAgi2WK41kCxeL4q8gRlcmv+Z5xb3VAWhWPJ3S5StN1+934Ft1D98vze6vfY2/bkUQoWir9J1WygNc+2Ms+wmQNsHc4BiWybA95tnnOORUadYbySB8yDpzq5loRoINvTQvS3CB0zUVGiVVlltMaB6MosLVxOckoOpAQ3K7JOxTrN70cTTTCMIclRlHbIxdpzUVt6sD6Lb4v0cEKgJ/j3BOSpVF33coihlOZzbxod8B7ZRXRMd0RHmQ731IM4Nrk+ZhvI0TKKxGVtTSSZibrmNtgFgM/N0GzPJZpdawcnFH8G8MxGKDhbuR0HiBpxLRmJYztjbfUslpNS71CW7hZ8RjP6U8z4MdCXINWyN+HOukQ9YWMvgZCVNLdzQyax3Bn5r0YQiO6gzDjPuFhTBh9kVpJHq6/+AcGvQFd67W3/cLXgisSRzmsB3YknAVTJBPzTyhofU+MTuOvEgcDrq+Vsxi+3whihc+9wSMPt6VflzBPXx6Y3JVagQ2aqmWjC1jiU8dJMeLz7oGzSQequNyFFqAsfUu3ct3t0I9qrSiJMNFUtraCuH8VFmmZwlRBd4dPe5S7EGvoVLPBlcqKrd2d7uBtpIpBM2NzH2667GrJOBJv7iBPyMMgdKG1E8btv6m+DklJwmi4y9lglMPYHeUotidibBuCN6YL7MNzXr+/8DMjImU6cN1wCHwrheG6/qYmDT/Mm2tcQ7nq5uxz4N1hQxXWfqKfl8UhxCXFlo/qHNNTNbQqZHM7bWBTxeOvrRlbg=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000986 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
