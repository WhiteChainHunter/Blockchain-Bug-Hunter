# [BBH-2026-2-001041] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001041` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f3e66a57c6f80e83d819e1db692cbb8728b228e390830a3d6e7f40649b6bfe2d` |
| **Plaintext Size** | `1170` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001041",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1170,
  "plaintext_sha256": "f3e66a57c6f80e83d819e1db692cbb8728b228e390830a3d6e7f40649b6bfe2d",
  "salt_hex": "6a5a5da98d0a1759fbd0f4fc330a82091423ac19e39b25b0d75f495d4b0551ec",
  "nonce_hex": "c89781c479e9f628c0c3649e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001041|2027-01-24T00:00:00Z|f3e66a57c6f80e83d819e1db692cbb8728b228e390830a3d6e7f40649b6bfe2d",
  "ciphertext_b64": "BgVZTJy6koy7S5+sTWGesjNrVPYwfKJ/2AO1cUtw10sxnH1qZsvMZt2wxYN3ddrggJ/vjC4/Kt8I6C6yFROJTl6X8N/TmKSPQY0Xlbj7YyMDk8ayOlK8RfFyxY0Xqx1BW1Dl1nSV8xYE2UDpuA0COHPOFziwCk+/EEM4KHLLj60jf1ugGY9S76Tq/XOFWaLE7UghIpNCsPif600iHyrjmSJWqZvARkA0s3uKuLnT1hP3Mkn+/4KdBanhCApOYXBzkk7DNJ8GvzpiKJud1SD88LHf9/ls76xAKmNN2XThCqQsQpwkX/omMHGp+aK8ST0o9VJvKaZ6dH0VtTrYXU7+zniFK/Qmh0cH+aI2h1ghAC54go5cgdJAlBmFNJxHL0IsSO42SkyQKHOsUlpbN2ql7cuHauzRx34qpMC7ooYod/Mm9gUkoyHN9CytDK11IIkKh6UvpPE2glJckf7Ud8ip/ypG5IZQsy3kDmTR7qWYflR52rjp9NYxt9qDZZwgMi9OQ60pIf5dGsCVQTpmqgDnZpg5BAqP1P/QlAX1PXZA79y3X3g/znSq6FKbtJUmA0QccrZPmDqe1+IiURCfMOtoORRt3k3leLyCDC0Vo4yNwhWpXUc1z0IkRz/uMXPMhmnceoCPcHUyirvKUU8rhINSjOuPm0h4Vt5dNiJHgFh4k8yJmItLco6yBvOfZIDtnzhl4QukA0bhgAayb+jEeaPtlsEwH5PvHqMePw0GmYvdLoQyF4IElPbzskv7/cwYywZ6q5geyDZlpL6IOi8sRBjV2talWkjyqRm9l5fu31dJkjTxw3eIloCU0N+QHQFjVE3ETt2U9PVj5L6mPrcBd1NQxNjG3fXTthZkNXirK11hXTjjlsrmykbvJwC747U/nhxKUX7yRMeoiSBHBDI4NhDxhjkDQt421rvZasyadfNS70Z6GBTzyVJqG87PU9PdbCRbOBUSUQMzOic/upeFIHMsmwWYGW4poajM7tR88eGdUOhDJBRy4xe6syPCTVTR/I8H3aDzYFJTs92I3/F62CieqnmbXlqva1wRIBfjTqsh7aPCu1tkuzuZNY5diB/UPkfCKLz9GfguKQQHM9Avv76lygoy5WCrMleRjmyIxdPC22j25z6lCnyE9SkhqX1RQiV7xjWXiBS3jjl3WxOy0SnSIIVyZrTmqg+FdGKaDyTXSbmxQQENWiR3p/P2OFZE3WEpD/SO9H5X4e8NKbFEX9oXi4pue5+DcKqwmT0et/y+DLmp7kws36r+/a9dHHBwnIq1PCPcU6AhmEne3nuh7TFQwM4tAaxSwKMP3PV35F4ZB5c3lUag79EaLGnwunpoHoXQAc0h7hu10DmDTRs2RIqQU+sQso7byxVXtVnSzyfhiqpvGAAplPEV6cr7aWZJxg+PVtft94v6JNw+zGJ/wDLYd3ok2bXCRjQKs18YSkV2wxKWgyVsfSaZPySc5NCLjHpm9ZcO6yLqcYDi+RFrRXhgZEgaUslo/kWeR3sNNTH6JfjWgD+W7aSK5sJwMkCD51QmPYppQnypseVRGpRCy7ENSCJh3+zdoobP/mUwXoe03y69MQ=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001041 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```
