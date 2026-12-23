# [BBH-2026-3-000698] S3 Low — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000698` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3e53ee98a4c3fb3c04cd037bb563e3b81b34d3f09ad9b2f9bf8307dfcd673096` |
| **Plaintext Size** | `1954` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000698",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1954,
  "plaintext_sha256": "3e53ee98a4c3fb3c04cd037bb563e3b81b34d3f09ad9b2f9bf8307dfcd673096",
  "salt_hex": "864e30cea314f20c83426cbea980e57f5d8f074893f103233283a8a22fb6bce9",
  "nonce_hex": "14a46150545f8b2968f5e5cc",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000698|2027-06-23T00:00:00Z|3e53ee98a4c3fb3c04cd037bb563e3b81b34d3f09ad9b2f9bf8307dfcd673096",
  "ciphertext_b64": "0iFtvo3SOXrD8DeSMeIAQk7nMFaYyOkt0oqaKAAM0LQycyZyuwmUqLF9MbtlX9T9PDzRGN9zKz44gzCMogCBAyoW1O2SP7apjppn0kXIzkYMSv9wtdko/QA8LaKZ21FpH7/FLWn5pLWSXKTBoBLFoL+OhJwyUPLrBAbf5qFaceNPeyxINzY0xfLRthx1zfwoV9JAhQfKQfyUJdlvZhB6lu+xL0tzxDK2gcEmRvgXH/xg65OF7Lualdy0NRIyJrUoLBjNFEvXD71NdfIuAuQ7o4SfbtmC7ENuClYv7c0BPUWxo+Y407nQgvyNGWOurJMlscZUM4EftfGWJdk0zRRu6gsLvk3xNhs2kjsnBCfkQ8oCJF1dbtQ1x4CQUxbsC/DyBhfin9vPxLzMaTfy+3HYitE0TxImN2d1nz7MN3RxWR+hi1PRABlNBT0l92UREkZPIcQvmZ5BAn0/huajzG2z++TcazQi3nHFk9CCtR0z8l/ozC1wpZFabsbrUvJiaqvbM5R+iFjeAgQTxq4I0yLVwwEYZa6vydw3rABJVNCdczxYmMhk1YkmQkUfFfC0l2OTFPlzAu1rP16Etru811yFNUOIf2d1bSmONFBhFXReRlU9wqAywYNAvdp/g7wgoXfCwVa3bWDZ3zLp+W/AqvZL7Z+y+1MlM1ZcwEi0q7Rhvm2CFZ7thMnx1LJ2Qt9o5jvpNYmRQQUXWOpKbseZKzR19q/Rq2vBKr3MoAaQmOhzQmtF73QzzGgXsXN9Y75AzvItGyvURxGos1CrFK7us7SOD3Fjdskp/g39I0snELCqUSbSAuL4w47PeCy2C4RA2YWtLY7BJPKmt4QFsnczAykZMwfmboRBEuBolPUXPiyv7ur2vdlJIcp1ozLwIitoSblVG1L/HZcRKhTxOZNkbGMr6+1Xn6j+mIEr9fVYUG4b8qKI5MGocJoJWeZG4D6EKWN8JTnjCwxMpjU0ynDNo6b7isE/0oIssriPvzks0i+3IDDyocBWoHYo29LoYB8l7nkiRkMSo8J4tQvzIIOYgPb4W5CGGRvhtRabdgpqR7a7CL5yFmJhRnOhFxnUKwgG7NDgSOk5o8rPvJVI6ER1l//n2Ic0U8uJ1UX7hlKf+AK1RIu1Z+44p+m1t74Nwu8s1WA09MQ+UeYxqE5rNTS4cnlGuFE5+G5FaGUcYVhE5IeU0lmO2Q6JTevPkJXjuAZgrDJFp8MBN/5l7nIP2AK/4wOcWdXWdmrEeUD76QujDvH5RqRZCybp4iXwzovvqBbyCU3atFF1i7OaE5njYkIXEKFn/tCZM6SUG3e5aQSFO0RzkOi+BoR2x6am7KQoR4udngOLuOwRYLmz2bShtrkcUihXqdV0cplQxU35eQSFQ9joQDbIQ/lOInVttIZV9t5nYyS77PyKxh0wfP8ZfzvTtEaCOPmz7QKN5mMmuVHm7KVp+21lt7ZGQrO7Cce9kx9S/b4pzGsVRZfItfHv/cDevy8ogTk0522ispuxrh9pq1RxECyGn0C7nrzRsowCBzSNRbeOa88uRJy+sgCjgkSi8eSiMY7PWnEIjLBN9rH2MBpbWZRpfvO8WW6ZKSTXiSC0hil1yAiD0pChIcsuE9SR7yTbSrvU+52BZdnEfi2GWjxjibsoGEWIzBKSFbrVtfWKOMz2+IEXwE+hHyWnrFsb9K8BIHJfY4Fi1zygBBdTf7lcH/+bLfGNlZgT+zAnm4cdd0jchSmf41e1k54ffEIlqwWttNt/u9N6qRstQ+XdEOFdddgr9zfbxkiYX4cTxVUXL9tDEpxgVPl3bIuuweSaqpS6db4jxL8UL4rLrN0TZCDdgw/0z46T0OrRuW44s1s9PDGe1X2vaaStqDuCsU5oBmVolJTHl2O4JQ7XeCaZwuwt/N17/kHmfLecTiQI6o7Ai9PJFUHErnypJ0glxSqCp69PCVMe7PlYFKxJriL+kGSWoFbogVEhjozLmqJ9WyO0Vr2WkOxySpRlfkQHQ3CNaMzNV/VCBwAWS+JW5bFAb9tsXMP37PS908vLosJn4jPs+fgu0Q57wfD9HChX1ajdPowg39BdotJ2jKw7hkWhwoA86tbXZSrX4WE/QYZ8B8d7BxpjBUsCTW4csQ2AkgI9XKZm10LR6S6qvk/PXq33jhXJfRg2RfyHgdhYUIASjXTC8V8SjbNBd6zwed7yITc2MBDEfeoGK227/+/uZLh9z1vTyESYQfn4WkxmPGgZ+Alt1RjdyrcqfJ/5WeQ2dV4W8z97Q98ii/BZNqXm9b4ZM6hQe+NRi4JguUQSecjkKRcu2liw5lHdp7WmZkX7l6kjQQHcam5gm6eJ8cZsw8L7hCKh2bGNEqUlrn4bIPiAQkATo4aWgLAws4d7AkT0an65EAGLUTRgFwhX9TCMUhCU1Etkmwqx5GqMh8kTwIC1AAPgJuv8CF1iL17B+4lE/HeoPFifI6T7ijZNHUgQ6RPc84gPgRguEr+Q/Sy9JF7IRIYeuz+AWvrgKCtVQDCpNc1TZN990VvuWcfpGraIKD1txg3rGxyUlepQ+43tGCPt6LcUCpRcgqbw9+IGOpCuY02OYb7UTk1ZeH2oEecFyb4iahdPHP5j6HqtiTB5jg/rX3LxQ3mmyXo="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000698 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
