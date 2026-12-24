# [BBH-2026-2-000991] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000991` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `5023f9627638dd8f8a3dd35956ee4792b26af48eb2fec31f08020193ca414c85` |
| **Plaintext Size** | `1278` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000991",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1278,
  "plaintext_sha256": "5023f9627638dd8f8a3dd35956ee4792b26af48eb2fec31f08020193ca414c85",
  "salt_hex": "36f4acf52cc3682a02ebfebc739a8363e36076ca27874866a2ab0f3cfe9a6c6d",
  "nonce_hex": "e409558458601ec4458b94f0",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000991|2027-01-24T00:00:00Z|5023f9627638dd8f8a3dd35956ee4792b26af48eb2fec31f08020193ca414c85",
  "ciphertext_b64": "lcBISwTiCHK8usXf+5tbelqljkhHGAvN81XOa2YbxPSjOb8rzDptK7fTCwJRyBTe7tW4qqw/qG6c0bw/F4ZtytJwmdAdelScRv4sE0JmLXQbJ64N0zO1s+b8O8tNptvLwrcdvQPbOhZn/2ikhMTDRy6ofFGpJhMlnwAgXS1ElfTKw46ZsO+XM42l+6he8HC/czheg/S4FMgWUdTPXpyCezznSLPG7xoVskVws+bikKNeMW1HIi0xb/fetJIA8zeNA5sgx5FOm2xBv6CDhieCKHr5TSj8iT8/fUjRThb7xo+4oyuv2GORMMpXiwHWfHo0sf8HhSgSo9Wv5cidHrcIoB+FUTCoITfmct4irrqqtgyRqeh5xo264U7d5fGErC+KphuXKyi9Yj/jJID6q2ChM+qiEwtqmoBlQnymnFOMaBE4CIJ/9sd435QIXN4mkyJnUqv2LeNTlRshW1sNCCZ6QfMM337Swti0UvFX1eMme/Am8Z997kkXT/NC3KNVxGukBUNlO8ZOWTsta/CVjBMcE9w4CSE+gcGNwb1ZD20u9dmsjumRwtw9suJPmEHYT223dL1E6QqrQ9nFRNXGcGGnVXjIDP3IN7FeWTDBVn686NSJoU2pMoDgF/97u3fwFygUxgyFrxmpvxYEuwwVwaTPOb0MO7CUbMRrp3+5FG31Gu6UXWV3Tw8E20RWO6I3IsDaxF0wqUF8B3gXBFIoxg8kDSjaKMGwr+x9i0LmWqiBeMXKaJ+NsdYp4qaGoJx1RCgQPKjBt44VsdRUwbuBZYDnOEB+Bz7LwUsFSB3WXLEPidOJJJ6jHvUEbyCGo91yh8pwe0TfIRWLNehV5N2XxL8WnMElzrs0Xad3PQqMiPa4Sf/jPz2JlmolLJq5/l5ggdgzvJHnScD95PqBNKV+QbBq530qXGm0DN24AQ01JfTF9jYjzUCXPPBGZaQiS0vFfazI0pN+xITxrIAFWN/0MUO8iJBjiyNg9ZeHZdNI70kwyghgVeJxtq/kwu1mGw9KSt2CWVP+Z+DsxIVGp8kTZ6bnuWnIEedIogiF2ejBHR92a0WBHgfvShwrpWzroLrE/vlOfRItUmbDQLtH9+0du+X8htVctT3hRYXg3QsmBNYPiBN1WJNRJZPBjRWvFLz+vNHSLDv+IdDey3KU3FztJP5IlpxU46MjFME9+UK3O7I7HuS2dQ7/tD6AO4whdq00Om+s6dbvH0ufDt4zEZPqkZPYIuUUEI0cdh5aJ2M1TYkLj7i4Yi7ifsccqSoQzDkMJl4rg18LMhGytSVBE4uB3KCHQiyj0hFc4BdaHKO0YQYoihiT/xOQCyFlO2M34slpk1apP6plJIb5YX1ZrHLjx8QzMdQ1fpfWGNju2noazYYhyiLPuvSGn2csEXevHi2wa7RoFwFhIXW0ECsGcyKoHJbRDAxNvJR9+QX8jbfSxv09j2KSd+nFyGggGlBZjwsbJUpPuPiParWxOLisLH8zdXvxX8fXTWbKbp0GM2PQCJvU8LWImGKwPLQZBQ6HiHddODs1WH+gbxTJ1Q4CY4kP0/ZLOI2IfBmnLZF7n2z+kqS0Vb3dLvkJkiNsAipZ81u5PsNx9J/+OJtGGwd/js1hbwu2t4Sh7SYjctoWOs6wuZJsN788KHNUOdj1UznAVo0sSn1BwMK8tGqPJ37d5CPSHY7YlImDE2iruoxEwrLEsm10UcbE7EjK9NeLsTZTR3huGA=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000991 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
