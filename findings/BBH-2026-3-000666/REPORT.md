# [BBH-2026-3-000666] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000666` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `ef926a4ba2bb3148e36d7accc587900b6772aae9ea727318e5b5772b8057c9f5` |
| **Plaintext Size** | `1397` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000666",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1397,
  "plaintext_sha256": "ef926a4ba2bb3148e36d7accc587900b6772aae9ea727318e5b5772b8057c9f5",
  "salt_hex": "1e3526cc535701292bab7aadcc44239db7566d0c95f6d5c8b6a0994db2efb052",
  "nonce_hex": "4828503c04ef375f15ea3977",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000666|2027-06-23T00:00:00Z|ef926a4ba2bb3148e36d7accc587900b6772aae9ea727318e5b5772b8057c9f5",
  "ciphertext_b64": "9/PNJyAoWgo/VcYBZ554Pbi0GR0Rl1LeLXli/Vtt1vb0rVqVqM9jdy3c6aF66fSbvNT+hp9ZgiKg7Ga92suimyH/kAjT+7Oxx4dpVcRfuJ81ye0O8qBx+rI/NxNJJyE6de0MdmDLTNQVADx8MeCRyEuvUDH7uHThHV74pDnngU3Y39tE11CMTNt1nWDoi1w0j4Mkb2iH58TehmJVtqeF13z0ktUAecSRBDPTcpiLCQXL+0JThUjsY7qJ0x5eO0ofo2Vrh3VuNLQVOSM+CZ9BB6In10oGSj39mhC5U7sNNc1INrxSs6/Ik3FODwbLXoYS1VFEwCc7YBUWi0gUs9vFi4VEUXFkwlFZK5CU7kML55S/16lG+K7ZSKL8nAV0yBCG5rztpKYOaP8jWCZa5DOlwDBigDmJ0gUoZ0v2XdPB9KMsGC31McGig7dIL8Tzxbljqvaww/rlLueSoFIV8iig1RWZkiO7BUk6AYJIwLRa+ErfshVgAdAkybGmMrSwkDkEvmRfTCmHiKWUZRzfFyBX6dDnrsO2K0yZLMEwq5OzU17h0aTmO6L5I3NOPE6lrN0ZGQXIaBCKhqVecnVFvA7Z1hy1+KLhWCU97VM2+hzsNnEZqon87S+MJCyoYzohQRvZY5b7+62Mr6y++h1S/PnDyqVJAN4Vb3LIZAq4aEdsL3Plvfzo7uEJxKWAwNrbSo0ItKLZyKzdB0ubWHxz/mGwMx8I/W7BIAKdVaVzDJ4zQjC4JqukvMwPDrxhN+408rdbbsJDhjA+sXfFHlWP9jQoDtl6nZ8tFa2wMFwqQZqDXiY/SWaqvz9YU0WJZo9v2d0QQkzACUva/CXcOLJgS5/zLASCwJAHUkiXgQp5plCpnXEnlRDtu8eGWce9Ag4AZh0FCyFO1AaA69b0awIUQ3Xihpgp2avSYzD28nKRm4v3j8x1sVzRWHQcUnpEnCGu+gXGd1e7TD4BifwGS2z+b9UDp/g7q+xYXPzknNJgnfCj6FA/W61hb/trpVviggc6fveZgHZrzZjJa+wZfbdcDAAXKBQjN5VEvWBEcDhMeY3LvC5DE9ZVj1Js+ZTKt26rinkfGD+9a6jp0/xH0EIYNsbJZG0PRk2G0UrqmAvAcGHF+0V4D2chx+qhAUa5aQKeZP/OZbb6qUBSuVxZF9a90GD1nfykz+2VSuU1UfwUa7iRAPDmS326dEZb9T9zr3uV9r6vjj9u5x2ZZnZM4i6SOmDslvHkYdiwfqnY6ooSwVZAyiWqXZYvbdCnUgPUNSjJNj5E4IcZJgqTjWL20mUE598l+wZQzI3QkrJPLifxRWXUZTTkw/Zoz5OjEiL40Ncb8WoV/GDNQJhJ4mE25FlJxQJV4/ubHTwVyL5GGNuz+JUTzu7a7jAspH/s7uqeW/1TWjBzCWZAjo1x9ZBHynHUk2IFv405fml/3z0lqMhavmKWvyM9tJCfxFgeqHLFKXtPp/DE5m1nv2giw02FNcIc4CWGRFwrrXbQd/2nGPvk3GnssQ7VLi+NFjxaS070NCYs/P2klLxP8tmVeYWnfliBIxlTQKG5+RaXzfHje4yV+nEZGmIZd+H5BUQD+k73RVAlCVXzjoy6Qcjrw+BEEgWBLBOGTd8eQAOGHm/RxHggDVGP17sgjMrk3h+a49wtN0TcvF8Q5K6tdg3iLqyPerlpQm1VBSgBfSNTzFgwq1rYD6LuPbeXLR3sy8NxZK2U9GUqlSBkk9lf5vvbWlFj7Tdcb8k4XXekPiqNY8A+jLMZhKf33CQO3kbbP69630b1LkTSQcISW8LKdN0rOxSSwTqmQuj0HirdnUh5UTsTjK2rB4HTN6CLp5eN+O2R4e6btZfIcBF2W0bgp/SnUjfxS6pv3rv2CZ7jM2dn"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000666 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
