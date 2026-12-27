# [BBH-2026-3-000896] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000896` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `28c85a3692a18358dd4ba33d3b415a61b9d9f10ce27b1a988749a9e296ab5d82` |
| **Plaintext Size** | `2228` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000896",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2228,
  "plaintext_sha256": "28c85a3692a18358dd4ba33d3b415a61b9d9f10ce27b1a988749a9e296ab5d82",
  "salt_hex": "9ca363f616dadb9c15fae90de1a2f0067086c4f56fe184e6a6fab08b07243e83",
  "nonce_hex": "9308c2004f1344db1d741c28",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000896|2027-01-07T00:00:00Z|28c85a3692a18358dd4ba33d3b415a61b9d9f10ce27b1a988749a9e296ab5d82",
  "ciphertext_b64": "Y2rrr+C+9emPZBcfBE8WA4IIebVstJsBRRQIfPr8LEmfJomvWmdV6US8r3pFvN8bmS0Ltv5/I/+HrtMwDCW7CIW9TddBldBC+hwISp1OJ0MdUH8iJbQYvG8tfBlYbH8EBaiKueCud0TqGSr5j3jqsEj08XrI2ykIeqF3cAcQG8jgcfEsPnDmdopS60xf1OZvvSbdJLvSnADpzTBfzPG4qVgBu+69uz8EoGtE1Rjuw38lZySYYywTfSzQoGhD8UOt2FQQQZKb0nksFViVMrKKwf1KIippuesWxpoov2fhW2XfFtEfF8AiyrF+DjK9XBGZdsUqLB0evNSIrrqp+YSmyVmbvc4oKoeky31wyyuiUmzpgshP8FUBwJyHXjCj2vG6m/WMK10UZCgcQMfadsDnuf4LHvrtyqz8rVUsQGf3OH+/OpkB35d1FuZY3FsXIANpyJjUwi5WQDrj+AH4NuqyD4hNOFCos1IOHaqbmt+3SELBuZW2nuHh8Kzx/1gZbTeGTIzGVmEcFwQgivYgxJCKTNiFOsbyiVQEM0snCLFV65omQxBW8DFigzRSeLLxrSs+TTIN/3p4NWd4G4MGKNbZ17D63zKAoUtDjgDySGXBZAs5Dy6MhPCPur1j8xhBpp+Un+WCtXU1hINSAL1lehg7Wj6r/kmc77CyWmF6YIlvVdQoKuwMMyVtn79M/qHU9CGRq2aPYcoULCwHWFDvzY+3sR+tRcCQ2AJ/+gYdpHllWqpCWMWJ+gGMEuRXnkBmns7sO5fyFddbqr0SQ9k+R9dgMDQMs6nRohgEA0iTmIUoyjBiIooAP6Jip8U8pc1fxKAAezQCyCAU37e8FP9AA3SmA0eEd0w5Huc4UW9Ul2rB7DTg9p2iQdIiUhUAlaQag9Wx6PBwI7KvCFphzBmG96d+MrI2093FSRKqBnlUs9EW7OpIK3y1Yaku9pFu4eB7K8ZnynveaAwf2+ihga89fjeGF1h/609AOUa/ToigIR4hsugJk7WYH/dyfQCRv6VVexaZqkrkd2bQmfvuiNVZVND/YUD7UR24pxT9rvzzSFHEBUa3Pax1rcDsqBdXQif3T4RnBgCMq3Fvprspv9vDOIN5b9quakmQVdYRlH69EYZNTKDjA9670F3w8pE3U5eVD7yEHLf2q8E4fQiBdYFx6d2U+GvrqR/Lw8JR3sFtU6zBfTsATDVGW7BMFV74m0eYMA9tuUkjgbM8+2nGnCIJGAEe/jq3eKLXccVHQl2RbGo//p3rzqSDTM9t4Z/0fCtmXJXOd4G18At6zfcISh3TrORH3JRfMl0LRZfkEMxQI1QgFxDyqLEmk5oBCvHtXvysGet/ff4M6+Sxi+SvXymVi1r9OxdaZiBRrAvJDBA/v3JsivQQ3O5QMnAvB+ri08RFTSiG0pmYg1u+Nh2FhaBeeV7W6w3bNBo7THo9Y0yvEMlXiHKPCxeZyyr9DIll/pJ866aaFvD4W8lmGlgBKh4tKlgknUHdAxaxzcKdHY/8ks9q74E6Sv7Va199hlRpGCBB8kTdEfzCmi9rVZs8Miccm3xchcDW86MT6iGWWsqSsPbIHVK9d6NTz6p+PaukaEkBy0Bep3sjLx2loRa5EsUa6idZsPgbxNlI+sM2Fz+AIRUOjMJvuQnX9eMIeQT7X46Nt/wsAw/dGh46/nKLJydgAU1RQfZtf9MCS2cCa7ieLP1mbrQoWFO2XwHEpXGq15xpM+1D1clBJNbAmMYOZzbl20PoKQcKQEo7fTw4be8ajixzcR9jSUcK9ct0sl9knVw5oyzrvOiG3pXNPCFvHitXB0JcwYpeNM1OK6b6pr05+mxuvUAZSTA6QqFDCasI1JbTpTOFvIQRMozGQ6lC/9kUgHti9pCwKy9dDVWJ9WCGT1WkbbNiB6Suxj5Qfv0lSYTlaj14DTTZ+DYuO77o/Q40/6jO2tOTHwZmcko4dCRWzuyW0DlkobgX027M9ynzvKZQn0HIRIEEvU4037AdrCe76wJ1SETMob7ElafhPVg7xGUVAdCjFHirFbe43112/ELA43awbWj2jrKaSzbJn9vUpz9+TF9J1RNr0GrYja798AZpcY1pGNfu3H1Ni3JCU3RvOHD/+sgUS07cE4UPRibhcyUl5k4PiDquGiXzXwSxQwFtKRxQQ/wm1dcDX0YbsQDgubxFdI0UdSIbBMVGS/io77sPWwkeCIfUrXONDFl8W0M2fe9iBbDdf3KIqquhpU1RORB1g3sHeVC3RS8mE0gJ0e9Id/OT+MaXAhYUZBzUj6VBIbBwcblECMLYs4nzWS6h53DBBRFNYzw64Q9+JswrOV0LUxYeAc7XSHlycoQcsYpezQTkE122cpvizlVU6KaTwb2HC5M4H1Aq3uXuJ3nGfIAxR/PFCoHj8W2kZlHxFBoZtbFu7YkoGyp1MzE2Rmg5mbMFaAtYb/DhEbl83iyvHUTugZbKqozVg+JoKxtQ79IRtG2OtVwQ/ixow/bo1X2SzamjwCr0aTjOB3SCzxeHF26Mpza4E3bq0TgPZnVHkACsVJfcf+5MtUoMS1CMqbvA/NyK2RlwsBT0o8cQlzbkse4dD1+DWOCLw2hA0TzBxAFTErTFPXipA9OqvNgn6zcp3RR4SN7avfnIyf+2l50O2093l8wgKrCevT09UoyrPVFj/oC5h99E6S6F4ynr/rWYQ5BQftJKzTuUfiRHpMWdYbfCpJBG1JZwtnIz9f1DBOV6w5Kp6Nc+YSzBj4LFFGq63uKfJGNLZgembv44hQrJKoqHypFNfgKqs3gkhqpFdeuWCOvqmwcevrYk6x9kUIct+0zC7EjGtGT/0dcvFKv29psheESeyyBioAOJmiKRrsmycud276049pGlnmyXgNP6i/b4X7ey9gaNIyBTFrRzidjdS51ng3oinh3Xg8nrtjbWzAM+eUXIP0XBQF4n4fKx/ahFf3s7YB2DyS5csw233ISvRJr+u/9dMJR4xDJafYaJ1wDtgtvI"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000896 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
