# [BBH-2026-2-001014] S2 Medium — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001014` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0e152610cd6b6a2eeb57beda6aa03bad21a3451b49945c19d5cbe471eacfd97b` |
| **Plaintext Size** | `1232` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001014",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1232,
  "plaintext_sha256": "0e152610cd6b6a2eeb57beda6aa03bad21a3451b49945c19d5cbe471eacfd97b",
  "salt_hex": "a12f20b94ae2fe217f9d01999ee117fd2df8c31b73ed99a5fc7c496a2e91b1a9",
  "nonce_hex": "303926de024cd50e1187cdfb",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001014|2027-01-24T00:00:00Z|0e152610cd6b6a2eeb57beda6aa03bad21a3451b49945c19d5cbe471eacfd97b",
  "ciphertext_b64": "RUhgasPgqMbLCQ3JqQeiH9PJaCSF4jJJOezwdp11WzswX8bLvP43vBfFrIJEG8905A9NbirWQtEW53fhblhCoZv5dyQYXNciLFkBJccTZhmVIjWFTuDFui1kAP9llbHNF5jtftM/gpXaeARAJ+GwrUfdEf+n8fp8aoW1CzVOJE7+mnaa2ahlD4DVBtyU2UQ6QkpD57/UesHNlf/mTttWCvwWQp53EyeHeqXD4qZDPrGPv5Dnv1ib3Zed/Q/awQ91SGuDupmaXNPeuAy1XlMkz3sb0oZpYfCMSvIE4vZq0HGjTGZwFbyIt6V5Izb6pBEzOww+sHgexC5E9UJsgwmDwXpJvNNqozPNFHCbu6e2fG9ke8ZeycZxAXm+1ztntCTVDS93zf05ergwQ0JC2GynQrP3k2h054E+IvEOJlm6latk+2Y17x3WhisLW9uWoA88kHoxofP0qb5K7xzICvJ1sr2zZC/eEzXGDmNz1SqZF6gFt/37qTBmh5rcOArmycEYcLrQHD2LjpmI7ERnEf52sZZQI8SAGbKbwkqqZAOqLAJclz8fMZI3vvBWdRnClNv1WuXFu2eu9+YcVuguIOMaXerDOBIiEFwq+CqJYGm6+rKY2Ne0/YEBXlD0QI1eCeIiWx0NhgvL7AToOEka80FiYeStbnhhdVLhHv8tpXVJrEHtoENV78kzVrJijsabw9LE6e01WXhi/ErGxBg10OF+p9qtoc5QEt6IYNSK2vnw9MVYtoets2tLa3Vwn0tseKATWXYkVP/+CxuRlhokcO+Ocgh1kZlopMOZamtMyP35Pm4fLyb7SJLObfXWVl+ttCQFtQc9VMOb4P6zWIwSfp4s1ga4JEBFjbsqhAJfh5ogP4Ad/95DH6zUnq1x3N3VIDSUNX9ph10dKFqAYN4q6s5mLw+f04hlYPmUkAqWECCbZNASsQNVtxwESj6aHWZktKFipkMGsbk7lHn4gNNNP8qQdRRXTl5UY3vQef5ieZ6gferWx6lb7KQPcwUTXD2aY8xJeSe52IXb3sGb+vV8K2lRlNyxamoDEyaOyQfq/6eeWb/CHidS4WzrwFBQUHmjq2H4vCy+kvya31H95yRGusU0bvfF0GBhTztIE+6dZK8A2XwSfTup8MmNiArmme093wPAqXUlRI3WPCCywGE7OmtwMmNWvOaMO2lqyIvnlPSqRsUU20ieodpINDW5T1wDZPv6074QWCcnM7jFumePEi2sDE9w2arD9QTTnrcbkZiihS4onBq3Hnhx+q7xsrdRp5gzvU2JtUd/oZQUxzEGkMdWStHy9llK1bThRoYa965ETCZ3gZW3nKVgTT2H7du0Mes4OnWuU0b1wCemxQlF4Xvv/ONZtHvftqZyX+eBs7C2Fchk9KLmf/hhBdR6a9BwhR23gtgVDinb/wXZDVC9/tgUZfe3SqmENZTtQsvjJdSllKim0GIJYeIllAAjQg/DKSeYWRXVeLBaGcnL3nYvfiKDgVYkBtF4EhBwy+sSCehjXSPr2mVQ3PaYr06XjOSz+sTPQDbTA5UR2Aj7ax8SQKb8fT/YZnZKemYk4juvXF9/Toi1cpC3+C2fx2sq84Yd9IpJwYNNW1sTlGhoOuW7Edu8ccS2Ht5H+TagU6OCLjn6GjPOS4kPytTvxEvOSjjKaUeS"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001014 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
