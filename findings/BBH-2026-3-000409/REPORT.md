# [BBH-2026-3-000409] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000409` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c2508a294397ec349cb20bb90f8b5930f4f5a657b0f62fb640e1151933d8804c` |
| **Plaintext Size** | `1068` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000409",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1068,
  "plaintext_sha256": "c2508a294397ec349cb20bb90f8b5930f4f5a657b0f62fb640e1151933d8804c",
  "salt_hex": "0b4fcedf7ed559f5740c02f9711393fa97f9a92a0a710f6e738aa6ca36e56d99",
  "nonce_hex": "f8cde67649f824cca46d45ba",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000409|2027-06-23T00:00:00Z|c2508a294397ec349cb20bb90f8b5930f4f5a657b0f62fb640e1151933d8804c",
  "ciphertext_b64": "ps3ZvoA5fKvnnRvd++2j+5KQa28SKkoNv6fmGYPiRB6ZSynUpyajJYcWqrgQ1zsT4/baLIg4jM171xURP7ZbM09kia59ezphokOVWCbTWIoY2duoxw2I2SEwerrliMHGFQndt5FMz72oWwNjc93ZONwXXGlGkTt9eW5aSBZox1BNSmat0C3cVsGIOTOIiTfgY6YxF7RoRrVN6kmqiBLCHPKvBC98nDKJ5zqnhdN36irS3Gk+XAXkGhLmnbzFZ9XjDcQPyw/yNiP8LeWwsuSq4c6Gsd+C7fl3bEmSGFSYxVHrNcUAi/citlKg9W0V4OQqQ/MuJlahENcW2zzzf5lHfik5PjHmhrnVu1mXxw2yjsILcDOO/nOwFeZdnqndhQXesjAATiGTbEeZcvCnSUyIG33MfC+c7MK6rB+UrCApN76a0tOjuJZaJ3nEZK7NtNxZ8ywYbMyrqgefOhQdz88SfHUuNCf/TYj0JK9ezyskniUSB4IN11OZJTf/GX5hZh5MN7h9Nd7TaXVp1SodbGA5S/ZEBBCbdrL2YvPYKfbA4Uw41FEeBOKFkCMc44uJb0akWMJeCyZ0fDEFqiy9DfTjQBg6Rr15qh1rPV9aUxiIn5GiEz39LvtvjDGfPsHHsufHHrdatDLTgfERGdAo7DLqh0vf81ciemNJGNd/ODjiz8QdEEHCwuavvtjXsBCr/SuWs6OG6hnAwJ1gnG1r0M1Dxa6gIpzsTzahXVva4mRHwTpJ8MMM+8f4uWVRhDbGxSIH2IaHdK6ws1GQ3XbJiS+jdCqN9r7fERmBc6IZko1lnkC7m295zM2wCGKUhVMkY7XsFjiWG5r6Ob+eK5qPefCm26NRKAzh99IguDWjl86OQcZHgxi0w7usAUnTZ/AspCmYQX/785Nu1oezephbTPq2YEdxmk0HCcWVa9Huq11XQYWM1fA74EVCdVVZoUW6/OGmgItU/muL4og7m9w7+fk0DMHOzJDZBA18oAd1VM7fMKa1auPCzNctVF3NO2QR3DfcwMSe7U+0KO+b8eCBgp3Yhwo2m11lt/3HTomLFjrh2cMdK5wJByoOdW2L9womF3FrSYs+E8tctEp1Jr2/zi0PEKXwlPqoUMp/lwvz2+65E8PX+tzja7te557zhVX5DCsOXUZE3UsiIkWnftfrlW/Ug6mwZ3ZG33uFLKbq/fYE13dPbXLP9PEXe4wWTW7qYSnedg3tQTO2OMmDZkyCaesLn4RYaRcSrtCp5t9N8V/q02lp+EGtc91/MBXUMdnnewTBAv5I2kubp4yKbI7p2ehsmyjbNWhy+IN0SrHM4yZpsGf7aR6RI8BbStypOxrPAz0JgZ3I8r9N/5r7I7ntImAdl5yDoTAL4cuI9nf2Rylr2AZrB7XTWR/weWO2360LHKPlKaiHaV7xCmx1OtF8F8QMdknkgTZUBvmsZpmeGg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000409 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
