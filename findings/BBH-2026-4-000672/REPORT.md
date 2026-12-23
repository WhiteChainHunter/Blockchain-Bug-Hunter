# [BBH-2026-4-000672] S4 Info — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000672` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `b834f287460f703f8ddaf6f2d1f71a0c1f4f21861f991c0e41a94f3f703b7715` |
| **Plaintext Size** | `1379` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000672",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1379,
  "plaintext_sha256": "b834f287460f703f8ddaf6f2d1f71a0c1f4f21861f991c0e41a94f3f703b7715",
  "salt_hex": "1f9acea922ff1a569bee6b8533eb63ea7e795c7521f6659f76a34b0119231dd8",
  "nonce_hex": "b8829d2e49731842b88b4575",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000672|2027-06-23T00:00:00Z|b834f287460f703f8ddaf6f2d1f71a0c1f4f21861f991c0e41a94f3f703b7715",
  "ciphertext_b64": "n8OeJIj5RAVzsNuu2NkcQUcBNl+u490yFZw97MbfRkIKZozEcvjRhj1oXCWeoKsYIeGQtc+TiWUeGmQjiOIp/xvNZ3rGE21RMQeBjTaidJ0UrSq5xvTHNBep/5DSjIv6EuK/fkZw3JwuQUinHJ6L6juCiJ8ShIjFLxpiMmcUTsD7kXTQzchl4795Cxqn4dtHgx9gWLv9wa7lHEzY9yB2ECJ2/ve6ZkuCz64CMRuGbauemL/GbR7OkttAYautNPl2Pam2VNwFsceaFPKz65hCT3zKTmla2tofYznokXpaWv5e3zZD6/7oSBueMudGitxs19mnrHMIojmV3yXKWCjY4uzkeaynRw7+dh/7mCRzWHFtz2GMuer00bDfUDGfQhp/1jkTWR86flw4GiT2a0SOWlcJ63ZYuGsD4QvcHBYxHbxnMCk/P3i63e8ycztoY5UqWhZGuejT8RlHQcfJDyOIrygFUbAyKrM6XJUTSUcYwh+YhiB+JHuV/PxpKfoWroVgr+TvVcxOd3wNiE3/iljh5/wty/GODupB1cScEoTZB9xAMJv6CI/FBOvnSWy6PU7LIyQ/ZL94mE7hkVtTsvnT7ImIgqR9EeTUvxF323Ru8e3wEPyvj2/9f6V3Lac2JeCVVoKLW+NBBUKeGIZlMAIVjhs1I0Gdlcd/ou3WuwKLc2kuyQKfq3lQwSD8dZhrvi9KATevb+TX8St6ZHmiPQtn1mLqhXdmhGTdxsX5mXbak7XujhWUVPGOhCxjOMJu1frrVXRvbsjPoW8fzoUjfAkSNK5///qHdm7qiieylzKhNcEO6wW/gH6bItO+9MB8/r1H5lULMgBT3lRq4YRlMSy86lEqhwNpNh8ySkFqEXxvrVlJpwwLGAwTn8rft4YKXUpnj0Mz3pW03Dw3Dj1zsH+KwPJQ0mA1SVSViRotv+fzA+PSrMHX2UX8L0spAN02iH4WXXZryjfaRsC1q2uApjVYFqJDCykWJ6LcdoyUztPjl9oERpBTCJ4XEgnndjtVmApYqkfOvD6h2diS65Vdsn+WJeUmVLyQgUmvcRkKC/ZHf9QD+j3I0OLRUxz9iti60zsiPSG2zM4en0YLPFCLBVndbl4Au3xSkp5o12A/JDygqq42yrWU+Obn1jvjgz1bkS1h1oO0PRdJDRjO15Q/wRMUMLGODdlODICAZmcmiSan/CkooA4TAxjYhXGBCljIFTSrJafIKsex9xZYz0Ab9T5pJX0uMhZdlDsvyXMEX08Vjy39BVk8MIRtYfpUAARn5i9AIPsb4zBXCFzewm5UxvOXjPS5Z6Tl2bQXg/KHgNycnUrVWG5AbEqObBbGUCUPXCzS/9HnmhbRyYb0wCJLL+5nzNoyqpumB1P506wwc7UhHwjDs36KlW9VfjWLj1LGe8TUF1lG4L8HaRdfN1CBkQ16Yj6C56O6xIOyOCvzjKObjrLX8H02VRJPIWOlF1w4+yb6ag+YeDHFoJ7YouAmPEwshP+5LXiXntb2a11tWU1oCSTmSf59illx63FlAVyJg0Sl7Cfrd5n1vDFuWR+NTLkpRyDgoQAzhHY9RlfCfcnFjz8hJHYthgfP5GTBiaCoDr0EH1zcslRbW1Qh5NhnAwqrVXYy/81uCafNXZ711TagswpITKoxincNp6XMLDP4+67gh3ThNPd0gK1Y2nWekBrJNM13XYZZTLCLsJdKp+4SD6S9ljsHU9kWTFit8ZmvrSsfPeNYk+2cm7qUphp8Gaz/TazPGD0MkuJXpfdTpqRXjzHtalFZMwDcKIFtDDyG/9r1Q7LhShF1Rawk78FpHAHhEnXC3MkQ3n/pQKQBHcZYvEMmMXMXdZmraeJDAi6bAE0Ug6uV"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000672 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
