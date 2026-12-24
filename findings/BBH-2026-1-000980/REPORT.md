# [BBH-2026-1-000980] S1 High — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000980` |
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
| **Plaintext Commitment (`SHA-256`)** | `b6d1a367216d3d322d7d6e549f3f55179138dbd0fb3709c40a8d5c970dee9970` |
| **Plaintext Size** | `1383` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000980",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1383,
  "plaintext_sha256": "b6d1a367216d3d322d7d6e549f3f55179138dbd0fb3709c40a8d5c970dee9970",
  "salt_hex": "efd930500dc157cefe9878cbebe11f19bf19a7de7d136d5dab0dcd27f7777aca",
  "nonce_hex": "3529220cbaec69ac1590be24",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000980|2027-01-24T00:00:00Z|b6d1a367216d3d322d7d6e549f3f55179138dbd0fb3709c40a8d5c970dee9970",
  "ciphertext_b64": "/uCJqxgEzTKSUIpthmeKm+Nyfiriwxnnhz659PSKWj1i45xmnwxZP57PNsTOnh7PiMAscMv0JkxwQEkRIxp2aAHLUGHKLYPa18ySqrIajnerTRfESoE/wWYaEvjLag4U/zxzK0NvmEqR8vr3Z+THAQrjIawPnfP6HqE5agWSQGIXv65/fvPUuZfKC4u5qf201jQBk6kk2+sIIhPLp+hbmF7pLWKc8X4RkMT84uugvQXz2q8xF8MKYlAjDQ1cPJ71iQCNv/hC7SjYiTJeGtDkS6J/M0LAJgz7cC6D4ZtTJsX90ouaFEVtbeva0HtUuZkheoyyg1JF46LaO2tFxEBz5JPp3x9WYj8ouzLMNHHrTP1YCMDnM9gXUj6gezowxhUcPVQn0HUp315EbQlA5C/3sOs4XZZefgv9y6Qep4C1H1ZfNJ8ZpUlwqNw/yreojXD4pwzu350u3G5mVH6ByHOcsjkG6VXByLehWtQhk5GCbrxlvicfqQ92w6yK7zbO729veNZgDSQ4v41RD70eQwr3iFB3W8smSjjn2A6Cp53mODZilPHoTwNbFsvJxYdBk+Kg+oY7agbgoYrYCGY8Jcn6PkhaV0nLgm9++E6qnYFc/e7vTf1OZZtkgHwzzkgoxVpDLgAHYwtrY6UdRue0Mlls02fGTdZXIckTCg6B41eLF3+5AykeNrP7Wxnl/CLeg3FHOIQGQv5DUqm3NRUQ8WmP2ZCItMeugT2PgJLIcAl8SXQjQZxLrE5W0LCgNKZodHWS2AL9Q9F/BIPyWVeFa6cG95aAwLF7YhXq07xXsp7P+WYzYTlw2Ms/PQ7YkVr0NudYjXHbZXrOWDw7uhqrSB02uJcpVGcp8imKpgNmsTh0yryTGa0slddn8lIfrLuSQ9LtHeSu3Iz4BJU3m1fGnfpP++XkamOIhrE1tOvot7y7qXsHRhqQv7NMq+L/RMQRdWjtnVKzApHaVfw8A7PMBTCvuO7OkAXw1+UeKbT97lZ81vuc7GGYphXpJOpBZ82CEPNDRM6Dztrez4XfC051SCOPOGVtBYTD+uk09St3dp8hlJH3lTFwk3ZSAhWXaxySmcdCcp1boc+d1U00Wy5HPtVteW6EARSkRiOzcONBtzU6xjC6wpSWj47VGP7mXj4ckHgHWn/10vCbOULmj5qsJ8Nfh/Qd+NSBSo/er1nXzEs5m1+kpQMtrLy0qvY0rBr2buAovIPJI01kJvopfgMzIC1kF38a7mfZWfuMLktBc1zs43puTZEGtcYOmkeCfk/TJZTQZQrue2BPwwykA3rRIAAWHZxj8da6ye0Q+c8wzTuM+rIsvd4ihwE2RkCWlO5BBjz3DVg1psdUPRGowOTu7AYIaY3pDZxYmslE+0Bd4tFmsd3TbySZx5Z6Fl9Dsy2YY/mkmTvTVgm+VqG1fIiIIkL7VXv8aq4hEH2Mmk09ZCSnl6r212wEsKABheWl0Q1CvICanrSjpWdGc5rjYYSG4kCdvX5hceuximspG9FH5Dx7Yw+o1sGyCguLrc/lZTbXIsIkDBB7opMF3PmGHJrgKBphp/JgLGhiskVV6iWNM6ipvo3c5O0UbvU0UeUEJqfTvE/S8uaHWvwDPaBKryM/zRbL3m3Ci6OX6KF4fYtPHiNSxN04PfNQLvT9dgZnu352OhvFn1TZhnCXeL674cSWrgaqcR8gnZ8g6WBMI0V/loA/w26E8gvMa46/WtlBX8VDRDMk4XToMYxkvQ2Ce+7FinAqR68CXhW/Ji2hHMXtcBoncZuMxTBuFubk9V4hVhhzLE69lydwlZELjDIXtFhWtyX4bXoHZtVEqEQNbrjFaBNMf1yA39FpvzdPVDwcfq9Ak5Rk1BKcJtWTeQ=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000980 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
