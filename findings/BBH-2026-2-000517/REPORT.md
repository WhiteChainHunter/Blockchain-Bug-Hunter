# [BBH-2026-2-000517] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000517` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f4e8ab963c6ee5f7d95768bd8b0c7ca741613a8c535276d9e298c5a49e7314d0` |
| **Plaintext Size** | `1438` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000517",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1438,
  "plaintext_sha256": "f4e8ab963c6ee5f7d95768bd8b0c7ca741613a8c535276d9e298c5a49e7314d0",
  "salt_hex": "4437d2c57ddf7d4a424a47d9a2c02fa2374268ee5d17f4293bf8b7bf320057e4",
  "nonce_hex": "79704a37af5f03eb66319ea2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000517|2027-06-23T00:00:00Z|f4e8ab963c6ee5f7d95768bd8b0c7ca741613a8c535276d9e298c5a49e7314d0",
  "ciphertext_b64": "0SWNahWHm8MbQZuPGD7/hgTXDn17aX3YLStmzLvEOMHjcfmNyKlMHgn6QblJysAlESBdxe+5jnyh3TwZxxcwTy5ZQCd1xfTaOaiP8/GOppaHziwW2irZJFJbM1YmiNlHfuaSVzB9supi+HAVkUBZaUsU7oItRT5DVCdAzJ0DlM7YYew5SDDGniBz0wIAgibeSdOZNlEYj8SaDKWmzE0x2gc/YHV698JhWoup2FylAdsCERrP5r7Vji96KxNKCP4iIxHXsnikSMnY8Zi4O4fcUI2s79CzRQrH4fed8nwGapYnYWzgVyOwaG0fuBdF5A6z6RK7g1IjibpwSptaGcMiWjG7OL6O4dOutxwZhHhHdGuwrre7HU59w+1T8AonEl8f/DTXTUHM7IgoKeWq16vEj5jfuPlRbXMuWiwgM6BOJpFzSStmuy0WRUlVgDedDiiGfbu7OnEYzwjuyx8Kdtx7YNw+qt0tUH1GJd/koAE+LLo7F0YuXsQtLP5olyWI4xm5j1zse8J0kWt/8u6w1Q3IGgJjTgbKPlEgMwptPW5aIPrSTyBd+aNHnvk7k1tFfQIQdbkwh20rDmz2ts20tIzBI8MS2JWvHVqC+dRtLmWNrazTiIZRhaq+atnHG30Hhw2pfdZnJN15QXxFxd6ZIm+jShSs6EFDJyuHPT2Bt5Vakt+GwZEALX16Yrw4DC1qzxrf0Tvqd6Y5FlwkFdP23qJe8yWkLY6fb/bU/QITL282GEyVU/tlD2rXPSAEyUDindPdp939XTnRKfD3sAc78F/DEGsrGf/83DR+IcA0VvjWk/Qxf3V0nWFrCX2OjaoDaoVnmGhQs2KkZzpR3So+A0w7TkZycC8TfeCiJznniN9dxbXm+0sODx79jbpyWRWtnaFhr7/3HEkydJQfiqPGIJPwaaTuUSo1Yai7dyGvvUDz1VyJrkr+iV2LV9Qk5vTkOcR8C0H1TC6zZFOkshiEpZgwYyBLu5xFD39RMYRjJhdMJ0BYm6rFhzxz5m3ZO86gL3TDeUMPqoMTVQvP4EI7eJcpknFHvH/N+fQkU1oTAbgQl2IimHlKSnaJz8fIwIoraFqUj8377wOt0aRxFCfwSoDllnlXdxGZBgfJAvKTlb9cTmWDhnmzm//35AJe1wdYgCUhy9L2uEuIl3kKKTulJcyCBQw6RiKyrTipWlsWy89+tUEqc/vHTHXW8ifMs1vywgmT52WI6hu1+uLX443i0eY2pNotUoep4ix9xbhjyIvyb8F2BeHhTOi9NybLHQ8vvNBGpFVmrLMJBwaKjdf3Ty4HDBnd2NuwgZey0Kq2KAQU8ATmmZ+Khgc6QBVkXCPHreC+WvcAMP0J0ogLhaOYVS1B0YSaM6uNoj1M4p9WREfhN9HbUBAIWIZDBAX8U1ddpl4L5LU8bJusA06i3mzBswU7e+5APDN5yDZ4eFyyn8it34PDHbv7T9mxydBH481KMpGDVnvsgqjesRW/4xkFoQBLe1oMqw8YZMomA5lhcsg+9+rci++4U7O81t4osnh+QX8cg7yEt9umYWDLEJMJKxIcwX6mjzZXz5gcSAxh/5awQfa/+m3CwZ6zKKbMHULHpkUFxx7v2UjrY+H5/csxaOfGhdz+xk13nChwZQMxM0uRVf5NrJa0+5kDN6hiP1bJcEjg7VRPaMkauNyoOImOacwRqyOyFxOBFhkVKVg2ydq+5GetnRwQXqqp82O3cZ1eBWWaRCRwrZW9DWckvZe0w6XmVF5HQVz77A7WMO0WToTz0fI/hHL4mz2wKfk3NP02tlhOVuLm+HGsOxBShufQkwSLY5jv0bOQTg/XwuipJfK8H+U6fxrWiiWSEYp2iKlL3tBJ6nIFcNRJnVWu+WSJdbX6H5ctJUrjtfRR0BC/l5QQPMoGnYnfsF4b98ASi2g/YPhn2jC9HwOUHJ/OsMlP8yM="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000517 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
