# [BBH-2026-2-001144] S2 Medium — Sealed (`HTR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `HathorNetwork/hathor-core` (`master (Nano Contracts / OCB)`, commit `4c66c73c42`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001144` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [HathorNetwork/hathor-core](https://github.com/HathorNetwork/hathor-core) |
| **Pinned Commit** | `4c66c73c428fd30fc354223f8f2ed316d6af311e` (`master (Nano Contracts / OCB)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:29Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `HTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `cd8288a6c4ab3e5c83321a6b63c5585509a20ce96da65df577d256ace14c8a1d` |
| **Plaintext Size** | `1175` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001144",
  "key_id": "HTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "778e97981c693721e24964a749530691f8f304ee89be0a7157e39c81293ccafc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:29Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1175,
  "plaintext_sha256": "cd8288a6c4ab3e5c83321a6b63c5585509a20ce96da65df577d256ace14c8a1d",
  "salt_hex": "7000b837a59098629793297267045c1e3e47e0389532372f2f04f7d9823b8f7b",
  "nonce_hex": "d0dc401e8b7ee39d24c275fb",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001144|2027-01-25T00:00:00Z|cd8288a6c4ab3e5c83321a6b63c5585509a20ce96da65df577d256ace14c8a1d",
  "ciphertext_b64": "xWyO9F+WTGp/lWS+G3M/OG/Gc3u3Orrq3jLmejjQHVlueiDsrLjP5OMCl2LNxvOYPdtUkleqr3aFmvjaI9XhpaJKLOz0HaM9kza9svynEd1z6Iife2+F818O3XatoHIYgx8X1gGKyBHAcV9gnQOu8Tn35dz4ndD+tnPCiTTI+ttOvonKTWQqUWCb/PENKWhfedRFpAugnzT4WDKhK0n1Jdg4jz7PqzkEkNlDTqrHNG4cWJdyGr2tLJYEGOOFf5RqYGQGmW2MLoVmyqEYi24yMzuDCnZAyctwBS6cLSxa2SEaxrQKbOVRu8Vgp5i+V+J8THp5UArs2hc+rG/uRX820aJZdxndHFUVPSDTRc1nVDZjPO+bZkG7eweHvIMKmfPK/gcEzQ4U7APOqQK2Ie6Ufs6mH6svu99SOQ/+i5As5pyz6nvJXil9mqa7wUN2EycveX0nYL5EPhFkEY63fZI7tvNZnNfb2ND0JPUogBi8UIFgODTSuOkhUlM7U3uy7BCaXCmiY1uG7qrk7gyh9lg9Db26y5tpi7MR7Riw6XC2aqc3VQOC9ofZYoA4dkS4hBxJsCHcuRM3O8qX81jWKw+NSHAWpxhqUUTgJTsGJIvz8At1wHdMyDajqxJ+lw1XMjBuvPvmVWgLTPpxAK+iUGy2LLhWudtFGuuaN0Yqf9xXnN6iBY8f3oF1MaAVJKS5u9xtAhKNtmaq2tLaol53SzixZrkFxpaP1QQlWxpP3+vuU25m834f2ZR99LfXPuQUcJwWktKBd0DwyKuFzkJT/rW9AwNWTqFzSe74NafmtjtvVpvyWLVogrOGbu8pY+Le1UFSP0sOVoFX7mDf5o2/v3WaZqSMTLZOd26o4LXVI2c71Lcm5h9csC+nkmNv24c8GHZH5trpuQ0jYniQF598hilkOqhbxganzdVio4/93+Kw0AR38yWCNRZd6Yr94awO2Fzn6mHJGXhINFDe1l2tJLolzHaB3qqANn0ewUVFYepU+S7nWvS3lEgbLigWborKX6gm0+nHlEuqCwXchINFie+LZRhB/Wmbnl7gVFC6wUHIeK+Ox6Xe5MhuRT5l3WXCY1itFHCAQjGYn+xJTouABrfMqXA0rcaktkIeWN/Q84BSqiNhggmaDfceZzbyohSxUdNdpjZGilAspG902L42nQ+4DdSYBWpwuEtp5w2MxRwBWcODDC4OyExwu2bleTpOkQlpRyO2Q6k+w9hqJyd2sYOLR/ZWEYuSnAn2gG+6L7gDs461VRSDBWJZImDwmtF7PoK9t3Omvx/K1QHAgZyAKzqyLEwnRAWZA3dN8K7M9SBGMEWAQ+DUY/iVGHfS365Cb2IcoBivysw2oCc5vkvxajq9v97fTJb3JPHrNGsSPAgG8EAkQzyKGPVVUqPRJtcp2NHvogqZc+BXX1qulKjj9ArfD5zt1U6SMOmEVEAxUErYDHNb2zvE6D5eEvf8bysA7YVrbq3SPg8EarZwNI0nCB4s2F+/GI5+zLmwlMAzBHZjYq+RxLRikpOOWxC3VVUpfM5IaZkVEqAA2Kwac56Ovbma0mbQDK6EDU1KZ+jjMrtRPuhEnWNGwa7g"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001144 --key-hex <256-hex-char-HTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id HTR-2026 --key-hex <256-hex-char-HTR-2026-key> --write
```
