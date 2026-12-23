# [BBH-2026-3-000582] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000582` |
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
| **Plaintext Commitment (`SHA-256`)** | `dea94020562adaa66b5132a393d8a8822f1d4ee122db27299fc35815433e0690` |
| **Plaintext Size** | `1121` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000582",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1121,
  "plaintext_sha256": "dea94020562adaa66b5132a393d8a8822f1d4ee122db27299fc35815433e0690",
  "salt_hex": "76235821d546db586ce30ff039f42d1729d18839bb32c2f512b2620c336d4f8d",
  "nonce_hex": "b0665882029f7e3bf2fdb8fe",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000582|2027-06-23T00:00:00Z|dea94020562adaa66b5132a393d8a8822f1d4ee122db27299fc35815433e0690",
  "ciphertext_b64": "IG1lZgg61bgWUwjRoUw/R+8wmJP/ZL2vcU7EfWOcw6sglb+Jeo4MqH2SYYngfW9iIhOQCQ+a9KZ8gYOpDnDyT0aJil5ssS7jRMg00Z19BPHpgBsX1Un3UHh0fmBk8QUIHtaLll2IquF0JP/WHwTREZR1qanHUp7FNwPRH+h1VC/iGZf7HT7MPsLs3CCufhjS1YB/AGJ/fGsZsQelOirKydkbw8LRQ2T5k1L/PtsxEuXx5BCWaYW3fcm5WvDSbyumlRc20iAQoUFude/ykEj6c8z5yQ2cAn8Na+Z/MYFm/hg+aihVCIIqeiJUv59b+MWGq2mzmOOe/Ut2Rl1sWxgdQiNleS5oT7GoicQUKISWf3sH9ZCtTVRc/eAGciyZVX1SZUnE06Bx+309O/H04fvpP4mDfkw6eL4Dvz8Sf9Kg7PMrVXP4676Wk7OENH1urWB+bQdxMkDeZdZcY7N1Q/jAJ6noSyuzfiV6ex4nwlMGtnwM0BNfXMoQPoaqa3QhqEmbkiEHe2FOZNG8RiQX8NJNWIv9KG9qOybe4Ffn91ZZeKylqfFlOufPRjGTKKLNTf32qnHP11h9Ymi5TLGFCMrMB0+uwXTzFZeosbbnLxCfiuFx1SHPTThg7zkQKy/RXLC4Js5Abr/8s/fB+LiSjhu7MA3sf4uxE9NXyYFuQ4l5B85mcjnDsDNWcZmn84nu3uiRCVl8Yn5ss1Jt7Pux2X0bgvpJcmcVOhboFw7r5IFDHVCtXodj4HLa5C6VSyHY1VrYV9nDFBeTWGgKfx7d3K3e2gBMMuQap7NlNxRiB7wOJ16L83IZDpXt4iMTn2W2VT7Wz+KIJtbGT2lfNiPvRhkMUxgjoB1N+VxVOJ3veS5+9noJK5IrS02ftfdlGuKC60i6UrP+hEk3g49sA37+VV1W3kkbqu4I1PACzxqMiNNDiuZU4yFf+/oCYGqBSJE9kUzUeXeSuxKbAvxAP231nYZ4s8c83crE0p3wG8fw2sgnpk5lnjUoDMD6Pxlke96dmCWXKct8FownR/9wilfm8w+6xMtaAU+MLzOEjH85Z3ax6+sWCDVOt0Seg7pkxUuiDestZYBkcyrTcJZC+7oAoVogjth+Cr93Hhrpc+pu0lFqNprB5JG+E1W8/rgxXep8oDrm74CZn2uw3aDenfKqxVmh8gvhJYcVbef5+rt3xkE/vMhCIm01q87HMjHlpmi3Gy9f4W/aylgv3O/7n7KmJQsVTIp0HT3GbmLb4rnSoX6LkdXmjJwKTIjnVUJ3BmPpx0ZXBXoMh4E0wRxCSq+zWZKLsuB/UI3JkLRddZVmjTRx9MHm9xZOfn/Tf9ukUCarUvWHyiWouCyTQUYPs4DwPMjdbvTrhdYZSrqdCqQ5kDL6BhGsSsxu6dW4J+khVnlIU8vlBxR9HzSPjw7REUacuwESxZy8DZR6RuSFJivlc+UzozOcvRNiiTu73qr/7VIwQwnE//mbqsihOLkcYK3krK+gMlqbT1vANw9yiE+6Iuq2QuwK"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000582 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
