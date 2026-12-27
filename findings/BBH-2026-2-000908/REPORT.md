# [BBH-2026-2-000908] S2 Medium — Sealed (`ARMX-2026` · Embargo Until 2027-01-11)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `armaxcoincore/armax-coin` (`main`, commit `2e2da96a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-11** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000908` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) |
| **Pinned Commit** | `2e2da96a61ba5085aaeb4f75c590d4cdd05b8602` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-27T05:51:31Z` -> Scheduled Unlock `2027-01-11`) |
| **Disclosure Channel** | Addressed in open PR [armaxcoincore/armax-coin#96 (open)](https://github.com/armaxcoincore/armax-coin/pull/96) |
| **Current Status** | `acknowledged` ([PR #96 (open)](https://github.com/armaxcoincore/armax-coin/pull/96)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ARMX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3` |
| **Plaintext Size** | `2506` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000908",
  "key_id": "ARMX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2d41ca312581992a3d02186ccf46d777bdeb56e36beac31021bc5e9765d7d137",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-27T05:51:31Z",
  "unlock_after": "2027-01-11T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2506,
  "plaintext_sha256": "b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3",
  "salt_hex": "cc13a51d7118bb2d71c9433f7a1012335db45c8fc988bbf098210696ec04e05e",
  "nonce_hex": "79864a8f6b1d9216bef531b7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000908|2027-01-11T00:00:00Z|b13b05144e1810b3fc12b63cac0b5b00b81730f45c974e1defa54a303fefc8b3",
  "ciphertext_b64": "M5AzivTTxypWBPPMXsBvC+og+ZZVaWXqs3safp3grA/liY5Nb/qMYPrTxSo0+YCovea8KP1J4wyPX7Wo8qcIoKjr8iNA+wmuiF9PF4cqQmv0fBJFRsB99oje3Nu+NFZsiTNHz0/s4bAyHBEGOO/Vir5PZx2fGhg73DRtokrdGRikUOPYudDPB5LsMcjc37lJlpR15BpJW3suSP1UvFTwH0hsbzoNvQz+fuvTKDb5PZg9HDfU+iUBtphpWnLZXGqxU0Ehz4FqExwM8xwTMCJ8YvPMaoEa4z6kSMK3bCWduCD9OAZv/JKNzmrvyQTuv+9VAFJ941lLa+Adk/vY0Qld+vxlFNMEofBKWrY8P04qVameU+JXXz93Yw0yokfjG6hRZpEYrTZS1W4J5Mb40TbqO2feIMimlfpNbVxc3sQeC0qlrkHG+YOYTW6M3oMep+qu0cv4BxHdC3GriMkjxzos5ZMJeePvZOceFo0PqqqwXOwJBx6XQxY5YcmxzxE7d6gUFABtWPbzcf8ijIq2iSktyqwNKuPKo5LCLUbN5qtH5dzSMUOUbQH5Rtc5yPbqWb5Q1QDDz3r6Q9aVrCZVsXpLGvd9dkbzhe8+fTKsBpl1ECHeGgsQvQJcO+/nNETW/D+wG0O6aiqnxfYKbu/SCKJmOO/72lhmOiH4RHFAG39/UshOiijFZ14WBk2b+1NpxRZ8MGWeLD6QmpZeeoraNRQqrLCxGR3Ra9dPW+8fJOuVB+a78DlzW7bMCL19ZRzt+cpddfG4ZEs1Edm5ibWCS7rMKCde/7qlfchOZCTj2k/d+y8AN+EwIv+WIZ4ZwsA8XStTtc6scRcRFpDQGvVUwwNNEV+7+/8WsUXKkSZczucFzM7DWZwJl8JG5xZVoBcC2k7aqItX0kM8/TOSLYNWlUt06rZFaBkqY2hWBHwJlRU8Mn1CN3VlMB5JQsb5R4iLim9bVh1GKT8YjMrpSG5dz4dqP1r4OtS7shctIffJLuSf7C6VxPg+XDaCXXCNj2w0v0rxdCf1HWJmt1zllOAIX6t8vOZ9LxKE5xNtr5rO31D/qLs1WG8MWprPzyW91Zf6lQ/nWMvHjtGOzh/2KCGoRT3snSIHF0sNBs6wc9b2nrpJ2QusBfd3eYZy0d4ot5rekZBuMmexiigas+zvHvhSUdsyqCVONw9m45XiJfeeSfihQvlZAUek1itBSpg1rsl4ioz6y7AtNldBuO1g9BSeKiMe9TDwOcpA5/pRGkQZreY5WlMCQH6O2iLKRPaUqCZG8/jhTHKSdNr4W4yYOY+2Q+/uJtK+Ae/lpN/xQcJ7zJ3MIp7fPwPNrgbbH6YLslvvG/DltV0IDSlHEnZQTYbVR0bg91MuyKNTcExC+URE4VCov3DNBCtm3qRlUfK859hrCghkNshKHYuCGTJhmArMQJXyW1AbkG/8lk/mlTk5+XFRNrNR0NKNXFI846v0xp05DMqj71PCQYkb2MEeqAAqtLxsy6trGFDT8/KJuQj3gluc1Fa0/ObX3r4bDwdP+FJxj4U2sTeuIzJT9t7vLNFZiO9EZ5d/DP3GLv9ETXojkB4qRDea1a4KLrdVHlOv2qkb+MEpql867E+uyLP2QcHXMfK2vDCRaY3UJPVMqWCnWEcASoJQvnq7dS0f8yNe+f3Qmw/YqTOlR1zaqB2yIgAsFY2WTMFU+N6G38ft5PY4HwMZiC0qthliZmMv6hkuU+WjKiTRhxX4zlV2/G8SM2CkjCx09rWf3l5HF+G97MppskoRpweROXpPawi71QWz3hH7NlSZyjaIBb7blx5UrGy1Ok1ijf+eg0FgmquXgkanxLA77Yp2xdhWbWneoD/avU8N850YV3d8GZe00f2ZNnJrOKHOA34nB43G0uvHCxLQqn5nsuMboBcuy/le+yqzGmsMKscZBghW0WrTcjD0eIAsjRSt2/YUjVhD6bNyIYzSxtiVBe7Nn8VlfDq7AQYjd8c06Wig0YruT2y1UtCvW9l0JbDQNweKQybRAIoy+P1yxVU3abF81CH8hEGIeYf/6H4eLGaUVVfFMKjn2lyU7EtRYraQFcAOBgoFh3ZfDew2d1JH1xSPj3VIrCZQ6epBetb6qHRFPw5ovi/TITx6t+518YVKUlCSbqzMh9m8AbUIct1HZjmWDdhPFgQlC1YECS8PBxBP+ZjxlpDcCT2VewLVY+fmT90iC8bRxvI8AH0UiiB978Hacch0HpUVCS/BDb/lBefOn6b0oIHIeKnb7H5CCqFruUzciSoIPxq4NHu966XAXX4mW/kavLNH7VWFw/7rPeNB5kfoZzlK4i5BRNwDZ26zhhlirDH4BipkssXttsOOwhk7ijbpWU+FrZgQ3L/zFdCiVXsM+Ymue3ykUlPC8mGGLExbb8fhWn2Z6STbnweAO4XZ82tr6SY+BLiZS4h6wkO1zFFUG72OFlIhiQ7gJtjyvgflsadAMfl2R/MTDLwmfxacKO2VT2BVYuMximMEbj/uP14MCMnY5iNr4YfrT7A9qBxBRdn0PYLuLecsz/gPVJzZa3eruHt8C/68YfoviGG6QWdzq9yFqcDDj4bz7WXyMKBmQc6XS37KDRIABhJ3nIWKXt14iQkNqLlC+rS2DEivzeooJ8SyqEGdn3Dd363IfS/1ZVKF92BK88xB6r7c/wDTN+XQk+E1QecbWnx9+dF+/uPGLB5Pcyx2xBgBOBM1ak7UubfCfGBB7rhpTmJn97CR4rrYOY34lQ3/fpczSTNNkgO2WWZaE3Mqf5Zd1nB+/bzUBcfy56iTSu+B8i8Or1N6NMwG4QfqJ5QYD33o4Xm6c0rYdxaqy/BByS7YF0umkwWvt88qwJtUzITYye21yjzQ7em8eueq8R2U0U3PamnHRsLCLq/tttfq0rLQuiYMaipGqvjFTkos2KWcja+LAscNUt39jAH7pDk/GLiWMVg5A/Re2gCQKTM6sJkAvhcBgOZjZAvtu9vPb16VfFskD1Cl8LE1CeHeM7MwkNhHCFesyG5cMC23n7d33bS+5mrQ+61ThNE1h72zAu9HDYnlECBgp/ZZx9NR2MKsRHK8mppNL7rIrpZ6GXKQpLjLqj11r7tDzkn177pBoL2oWqgN6tp4Nb8Q0jDPEzLna3sY0ZKHYUYAroL5VnjPoqa4tkqfjet1wY2p1fx8p0nlG0c5c7RcUGq6UWX7BQVLfUMxZ0dwzwwIOOmfhEuCTTMISg83urQbDDPeuy59FM/mCjR+XEFjlLH0ahRkozFzNe8cEIPZfo3D4STjcyrtCJmsZ2K3hTpaCSYnqtWwEEznqFzfZoT5gBn8dQN63ib1P4JF9INQpnc0LmkCZMdtrZfekTsGJqFGKn5jFYXl5Gg="
}
```

## How to Verify & Unlock After 2027-01-11

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000908 --key-hex <256-hex-char-ARMX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```
