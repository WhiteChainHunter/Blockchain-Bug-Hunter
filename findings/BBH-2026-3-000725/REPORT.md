# [BBH-2026-3-000725] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000725` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTV-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `14a478cfde302e29723b45903d6e5290689b8d4ee10d5cdafccd18571d62ad98` |
| **Plaintext Size** | `2766` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000725",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2766,
  "plaintext_sha256": "14a478cfde302e29723b45903d6e5290689b8d4ee10d5cdafccd18571d62ad98",
  "salt_hex": "6d2332d48dc19317742c8045207929bf7125412af1d461ac8dae2a44d8e9fef8",
  "nonce_hex": "ab8c97f36c8fe0fc4944f930",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000725|2027-06-23T00:00:00Z|14a478cfde302e29723b45903d6e5290689b8d4ee10d5cdafccd18571d62ad98",
  "ciphertext_b64": "bO6iqzeL1PANAHba7TyI9DN2PbwXjRDFjqf6LsmRAFmCyx1IIF8G3jK80xRk4j/FTEYJGKzDaIlZjYsNlGFrJUB7qJQotB6i0YwRoYjKEwBbolsSq5x2OMdQ/PZTLwrsA0rKd4yd5VQKEhH23v4YLJRK+uZPtu/OASYCUDF/G8zTKMp4ZY7dKRPP9sf4xD2IoK5Ff/Qe3kfrOvJRyTyZsKZUJZwGAKzknkf8fwBvLC6Tq1qtkjLzx5y6lzL87O/3QH0eP7K04U2ksJBrs0BdrM4NJgjWdce80vx6hlGtLl0jm6BgUjVF+eAuZ56NavMR6QoOedYO6RLl5M9Lxpw2AHRIt83TJCigWYr2dQ7ODOrxoHv58oEiha1Wr09fn2h+KGPPGQQ3SLB6b7eLbdfE/eHL2AZor03mGkOc64r9X9ECRT6/IWMiPeTbfaqg+NXB8i5cAKaVqjqoQR8Vy4/tdaAcza0sdiR2ZqO1LNTELIRxktwqRAjsW7XNF1w1wM4TsATScZi24Y12Ws8lJcdbp37kglGtg+q0BUn7BdOhz82e7PVv/IT0oftDFky8L6CABadRL20Y67n9U4cYifaVP35XCJgqgx7K+RoQnriiXsmuaQDtFsrOYICgcuaDhuvVcvmlhfi7w153ZjYfAmZFtcNesqgvQPoSUeHJ+z8W7ukJO7lwVXGLLRaxyMb0rR5d/He8p3ctuR3s6dCqDtTmJoWlHOdx6d5sE0lqvN5n9j1cml3OQib5YokSzBUiTfAD8K7bW2QsNtMKOVvUeKpPlWkLpQQl3MAfn047MIvbB9trKdUgaJlR2YrFXoqKBqCaIhu1+JNTr+Sd61wgAzXGoOLx90vcvkVFQVyCGNC9M7ANp0Ajr3Cdh5GdjYrHpEQOsq16D12olGjQK5FjS66YvvUgNps1N0d8944pTC/NbEFxSwOi8jluEGM3J/lGYXFQ1OOL1LnTv95UWg/7zTsEjBZw+r0xXTSkheqtbxhFYIy+p8gxOvFihaI0JETvPJNO8S8s3MczMP+WYsY2PIeW5v2atVWwjjSfOBa8Rbhr1sDuIMJhVroMYsdQXgQ/kC1RlTD8HBQ7revBJQiu36+YjG9EgEOPQzXOy28B0P+t+Bw253b64iYf01xSdFfhJ2rNhovwMeKM6zrTNiKo0qRzOpjHgh7auNikZertScTYqyLZat3y4yRrwsQu5kBtIwe8C4PnvXwr8bHMqaOVVZewgD5nTTKZQsccjXOjyn7lZjVsU4Y6EhbmgQb0TusdIRsy70U3u4QTCM/zjcD/L/BcweKt3fsx3GefNqUQrdn6BCFU1/Bpk/DqJvF356iicHupf/WEx6m5MDpH/ZfChvzMz5gzyUc0qaetrIIfIoO7PLmYMklC8KrPYEGIoonBkJpzkYVLv+xE7ivwa2cVgqCnqjLAeTrmW1jbxMo0PRthEd8t2nsZ+LoUjomTWtTKfseDHPXgeZ1acqewY4Pf33CjR8HZUIGdl3fhMSWh0fjOqnMpOjudL2D5IJ1sID16mEtehOh7sLQeJrrJw3wW/2kXxIEs3YcOpmIbJgrDcWZr2PBk/DjuQ93v32SvEEqd9/2xGRc+tO+fFiTQWhfr6o3sTGBa6x74p9PUQeJg8Dm2+bOZNKOAbeqrLJBokBPpGCS0SLUbFk+j2lt9wGDqriHONuqe+YmTdssLIGZEDn3pWlbFRs8XDvOWzD22iBLGwUAlMjgLmEwLqG9zLLvWg8TT3HhM3Lzu0SYYWTTl5wJGS4o7wPL1g9DJC8e6faC/3C5zmtzLqHLkXkM0huxSJTG6Rez7uUJzDOcJF3fmIQlytN/u8WU+kHS1mTCtMOH6rAF9hCGw3xqnBZNMdVPJVLwyIg8hvPdaN5p6P4xCCWMsfQoHGMfsHLxMbCfhJ4ZdjZThCRHbuqTr44kpmCepZhwy1FiNRBHeAaEHxI7oRU8QnYhySLFwZ0Zt7L8riH1QdEzRG3EIvPSM6P5Nal2tx9c3PLsT90h08tUCdSmIa1jTCqsUyzv2JB03sumRaWws8z3Y8SJpOse8DTNG0DvW7Vz1bAj2v1KkdkItl+sMrHPz+vAe/tlUKAW50n7cBpJDGnDLmWbPP0EiXcUofvEwjgMUCHAeSIo1fKbRkNPwpLlyxucujYe3qFqipAZYhIAICpHNTvaKB/gtoB08Kk0o6xmfQ22aU767BEQxNtWRbty/UNlcp3A9oA/gx7YlfQjqYMpKCdkTgNzIbUtqh1ovpIrauwJgThJx5njGIzG0lEBt8vY8NzotlpRVM8b0jooPxYK6tPkLXZP17zLhyNWXvNAgP6EUwBhXjDpTcO2mEnJK/YxTjGulEwdCkf4PeWLjmxh4L3FU30Lz7QxfRa9PcudafUifnAB/QkBDczRksEpC9EfJn/2lDa6JPqe0wXxbiBp2KQmcseBEtwk9H6jZCdvntzbf98uiFOSzjwBZVzOOGN2F+fjywFelF7jPKFiNFA0Btu72wxFOYfO5bWP7o01d/u9//bWy/rtnqZoMn6q7C0juI8prR4KnMoDnBNxSMB6TzD/xKKwmHd0FXdpvJRVaqm3GCsWELZjA8nfef4aIe1np27pQkECE/5iyPSgXqKFpvZXd7ZqMifMd2n3kw0xoFlbGyVFOwE6lbOBNPKSifUG5omCUt1C35EQDTEhoJ4E2MsRPP4cu0Jr84QTqxnhvIy8Vw1aWG2VDsSVWLnwrKHedcfzJiq+BTYixVuki3lhmKMjO2o9PUazmQLiCJgaPro551qMHOaUJXC97nLdbhu1xk0sver4nwdF2pnBi8KQV+ADj0/pkj8SdqzFejdlmA7M6KwMOuPkvq2rmR9M0GNqoyD9PbOmK+dJi79qaYsHX86ycTLlgi2LNR/xVj/GlLq3Xvk3jvCeMsZh7q3FhUUZzfMj4tWSBSprm9oLqhVc7SYxwpFvQdUdr7nR/Qr/BWuvQpbxzhKAiSqnnS+4wmFUS604kwQpztOffAIhfp9/PZXiLH9QuVrraESU1Jor8AwkBSo57BzpwoGKPhd7d16oZpmSkD6xyhrXa2ZwiBXV0pVdC1roJbNT5GR7COSBZXNJDZL4uSpNW/vfkI79yRFVj3VNQZHP9+GvzZogV+/N9FL1OmamfkXxCiyRcvlROKqQ8alY8HTB/pYIlHyEl+XVM2MJYncOMSNlCxb1+PEWZXfyXaCz9Leb/146wwJNTfWweFZt5vO7RCN4sj4BnwrzRq4IQrITgPolSwrO9I1IalsC7enGECjtZI0eiIAFQL3tpeeVMHWTQv2gn4IMfjEiCtg60BuQUConMQLuW1yd11ws1WPAZ3WI3ns/SGMIRnGIIWLFTH5GgBR1w0Pi7bEhGsecKEn+UTLjt3xgen+4WHiB9P2Ty5IeLPY0PozmlP79NTv6hYkM4W6ifs8Xq72fhmSRWe2lyF+kPylgosrhYfInkGOxmta7AdcKCiYyvz6HfZW4th6+K9IYoSfz4pXh2QPPOPeHBtU4EbPUG8i7U+oQdHZFSrttd1IM8AQ4NhdvP45baYc2R+6WAuOPjCtflgUIVXIkHUxfgktUqfJTCg5I8oTpXs6UizA5IARvGyEi+GnIc8TY8n+L1cCErFBmsJwX7JXyqiqCncQhb0g8xvE9y0SYsgg6v8XhrqsRuIYu+QL9iGEfYM/3HvKh1tQhCw5MOtROIjEsZAz7EAA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000725 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```
