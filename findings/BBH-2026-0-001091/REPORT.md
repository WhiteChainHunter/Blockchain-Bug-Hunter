# [BBH-2026-0-001091] S0 Critical — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001091` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [qubic/core](https://github.com/qubic/core) |
| **Pinned Commit** | `9078b911e31e4d98c433a81fa54a0eb87ee13e24` (`v1.318.0 (Epoch 245)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:07Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUBIC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `6c0de10b23090c454a129d50b043fd045cde8ec5602b5683b95066a9df3aba99` |
| **Plaintext Size** | `1331` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001091",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1331,
  "plaintext_sha256": "6c0de10b23090c454a129d50b043fd045cde8ec5602b5683b95066a9df3aba99",
  "salt_hex": "99b2e88f1a10e2bc5873aafee6aab5adea7723e5af2c145536897e62f3a2981d",
  "nonce_hex": "1577e984cf809a56bf21da1b",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001091|2027-01-25T00:00:00Z|6c0de10b23090c454a129d50b043fd045cde8ec5602b5683b95066a9df3aba99",
  "ciphertext_b64": "A04qVG/6Hj8fRh6zJbbIaO0UKROsN5HKDL1aE6enfJPAUfzb7noAfFOf2SdQH+Gzu2ZqpBt7f5WChl6upwxyA2LpGhgUCzow54GBMMwuiDxb84oOJEaEI1N7hg6FtPzqxK8RpRiPe7l+KWVADaHXltLEbWCZeIQRYcoCF9oIUxeqqZ5NDGuC7Y4J97fxyzs7zSVvB+ee7yTBJ4DHeRWqpivz/2YCdKf+SlzwaHc9ymbKs1WnYuA1EcqTAtBEmmhPfw+k8RhS8d8NqledW8R/uxhgkdC1nNSSec2VP6mwO6ROaI6RdSq0V4QIGJdfk4LBB3/wRnkITvkMPBMs4MWEHMP5nEaQQIlrSVM14D1Qx+DuDeHsRFc34UQdq1y+MzjEaFRmu7sVHowoiXU4C+kagt8MMi+aBBGchdzXzNLR7kwZQWPiyRb60D+1XKmgcEGhLgwtvD1ctj19/4uxpDRcM1pjqc5LETSHowzbj23XbQlNOri6xlMknAwE2cTUBO0xGIGZAOv2bARIFD7d0rzlLfi8LEKdjcbJKq4Uz3RfHShAARl2Oj24B2NMgrIZ9levXYJHPrEj0W2Kh2Zn2vI+CIil0DYpqIzbqqnhw9ULVmVKUbIVYib/aMOBuR5cJqIbdhH9Jb/+1JMcR2IOE4ayaGkf0lGLCeG+AvdzW5v2kwjVRoiT+DbxiBbjnyIfY/MBT7y9j3km/ISj+M1qUE0cQFrsWUB72hgoi1kZnAjdRnxNPSsLZXL9ByjL0FU+ip19RijoIo3asCrYM/trZn+T7xdRK+xeqgAHfZjK290qzfBRkLGB/xj2CDKXosctsk0b9B9rjW7I6VJVH+cH5J3iU/BQmymDqjRz2wFxnKiW+2ff5DvIyE7tmrz7e2kFcYlsYgHnGCm8lOOrqHjjvPSJB/JyvUR1E4uRZS/8FA54jNITsZBkd+qZ7zaYjVBHOFIY62LmLVNJ82TeLVWGFsOKH2ETpRaRXbD1dSkpEg8nFLLZ3gtGjSUVU+8NcCnbJm1smMlQfU+muRyikVKhsVOaXcHwmnsLJ5iFJBFKs+hrvsBpv+tH9YmsDAzInvvsuTAc0Quf1nkzxWWQowK5vyFGRvARyL989E5ym9dY5qLELkq0sQzLvOp/1IwJ0jWsEyNm1maw7m8EH3UbLUiAppYkZR7Rp3MLFNKfkMpYdn9QFEzZaFY7sp3NnMum3PftYDcjwTqFP0uzhmzdWnDKWmI8E9Pd3SZ9DadJwbT6Dh6Xjc1C4Yjy/ywv/VBYjOKjh+DAWlQ3/qU+pHH5iFehn3u/48OffA/THGTC3D9GF831VBueqSyqrlq61PrPzFdvRy/XMlO0z2hfGopjp/7vAnHNh+ILf7tnYXormpWpN4tmftO0aJzGep5WukqqiADcEemH1CodLgK3VrWjpAIeFjxcIecUVLEw7SvC8jnMLLGoaK/aXSGb2U2HqpJupL/O220VsuprPQ6nBQrwwVWCjmr3KxMy/YnRt1SLuifw9FpN+ij5Vty0OixYaqzD5IBqa5A7a3a/Mn9fdVzGi9n5yaMFo/ADO4/hzT5e1XL9oAtHZORyUnDXB1KLD/V5guzjICKtT2z1/6zWa+yokJReBlbnBwuWj/72mXMqT7xH6KTxoOsfC6hiA/q8QK0Rh7j5c3ZNJ0a+8khgkpF7bm2jzs2C15XNH+m6Gijfw/mpfXTUSmuMxcqGM5lEgD2pKt0NiXVApagvjweSw0tWh+EHTceEqZCLDdpCVZAimr0KhUsyjKXOkeHd7seVKHtM//RyZ8+0Ic6u"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001091 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```
