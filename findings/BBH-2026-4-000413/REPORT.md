# [BBH-2026-4-000413] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000413` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c32473c852702d9778139f196dd41cea5c60635eef8be6a06191196233439e1b` |
| **Plaintext Size** | `1111` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000413",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1111,
  "plaintext_sha256": "c32473c852702d9778139f196dd41cea5c60635eef8be6a06191196233439e1b",
  "salt_hex": "d3f8b353f5e7a72db70ada5d2d3f69708d6d5890e67d2d05f019811d10559fa1",
  "nonce_hex": "71736148d00e4991e301a407",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000413|2027-01-07T00:00:00Z|c32473c852702d9778139f196dd41cea5c60635eef8be6a06191196233439e1b",
  "ciphertext_b64": "meDU8xS+D6Y002JWlyEEw14KzO4aajGwyIDU4s3RZQ5ImE9910dhFLbEOIHVm5DFn+k0RUKROrjojnufVlnwfKWfQq9uKefLQismDn7ftesgQzn4d8tM0rE3ivxVS9ADJOdK4WgUhdJyCnZBqmEfpg2heUIEdLsbmZIGdXhJJkbgrpVGaX2VGLYmnIqFsGk/DAsT/2azxS5RYgOOzic64cs8lL1mlFQmKr0T7pV0mIEcmloAswh+qlIrGqDiZwOTNp7U1Z83lwiIB6a55PXORMOSbaH4+u05juLK1AY5QoFef7NkDbsVgbZtauHLtdfTQR6Bzi/FhQsjyq2PgVsWfIgQJWeGBtpw0hM8OqOs/OKtA50Fpduzr6MqSSc58uMJay76BysXYMzWpz0uZZseUs6nWw+WSyEiZHY+aqS8KfPHFP9SkFyt/elMItVS0qcjjmXjkviKEzp8Do3iwJvEkzqvDJn4c2NwnxYyyeORa+9RXvMt+crpl84sSjdo8+56mUSyCtIkfmQL5qI6Fz0Y/DpPN/5xPmH+BfGr9OUkcJE1fja0fq9H+N9N2W7xMM2isZSCmfr+p3mXmb+pN4iiAzmYAuBZKNoaIDPOiaWl5Y17T/KvEFlauteRa7RvpCrN+Ms5OCQqHJ/CP8LPnotXmo9gO8ZgN2bEvti4nNRAIb0CR88Yi+g6L4ZJ6EmCU/E99U8JL7UQqNiARCPCExXr8PEiOac3Pllz4Aubo8oM3PA5Sbi3sTVrneor9GpjuPz946G9BzJ71v3Sph54JHZimSFqBUr8qY74sQ2/C6qv93HBlYi6xCf+ur6ZBDEeZZ8eBY+jYjpbBKI3eVJlHQYWzZQ4VDg5GyNGc8MzueU/LgREFbPjgnr0JCQ7SV7xNzeIgul4IhJRqm771yejQdJVWFQ2m4RkhTkz/Dgr+r40rvmB+RBZOGntkRpkDBx5SATDOT9qgcE0in3iEtaL3vDkRk39d+LTAWFOogffJCU9eEEWtYEcH0Ae58cr6Jct69gt7gFZVE+MfEU611ULVC61Z6A0MkE4slFFuBzv+I7VFi3QTA4NIrdMr4QXngad3EdsMrBmRi2JN6dynxxw4r/kbsUw5XUO3hatxya/DIC6VC6FUY0H1C+2m/i6ML1T+ovgs5VpiYj9mbqHpg1i+nR/GrZsAWJRsP0ugVNuvnVdbStJU1lBxlbxvnEStoDTvPmDYY7FcYvGbp7J8ROCWqPDhpDXD2k3q9vF5N7f26GOgL1I6MU1/Gx7w8wT4LwktLSIQ5OHeSvWCbLFgHguM+1n6KNr3F9wDiWFX+giNpQEf/KvdnkdhPfVTOui+yDqIY4MrWcyMDibyMDRIgUyw+YQa+BfYwG3bxvEkwUqTG5CojGDO1BcelxdvHnaVGC7g5kCOaAH0yENJrHU/nVqfHYBaWgM6q1edclUfXp/URyjDt3I7TIqWznKzXB7gE7XCEVch7okJpoif7vMlcRYqB9m0zMvsoVFo50="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000413 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
