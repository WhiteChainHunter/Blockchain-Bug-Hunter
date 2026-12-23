# [BBH-2026-2-000766] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000766` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ace482ede18c5aad014a46368737463abea1ce53426302c2338e5a77b141a86b` |
| **Plaintext Size** | `1429` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000766",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1429,
  "plaintext_sha256": "ace482ede18c5aad014a46368737463abea1ce53426302c2338e5a77b141a86b",
  "salt_hex": "9bfcf9ae0e541a78f2d28aae89ab620595931f1564049168b15eca6317d539c9",
  "nonce_hex": "3ae237055ce891d1e39a08ce",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000766|2027-01-07T00:00:00Z|ace482ede18c5aad014a46368737463abea1ce53426302c2338e5a77b141a86b",
  "ciphertext_b64": "/kbXzwlum82xmdTczB9HBSe0o/3D8eTqLMle0rItEZ+BjmPdUcopy8BfVgW8RAfOkLqnIgV0RVqiTqWIAxAoV/vwUnOTb2Jao98Zifm7HBY/MLbBB5/j3ZXhZ/NFOsvjr7w6aqVxXy7Ofm6DAGdZISbQYUiCgdScMMI3fvTnbM6mCdOahIInAiiWaKdN5HkDiH8qQ6esB2Dv2X3z0SQ8/sgPFMV+JEytc9f9xO8ciV/UmsK7iUcjyaJ6nQW4mxfaNJqylibYww7WKc7E235kfYpoyTPZ6snqM+p7ZP05HH8aweTajtn7ByPJG9M83wJLzi+vszimA0/Om0Q+sEoc3kzYFtTJbHIh4G7FRpAZauKfFE2+abgJyRpZWOcJYe5KOOoMRm80fQMw+KdeMAVqcRK9ya3fmgj9tFdMn80RyKywsl3Z07fXrjvH0P/vqDwssydFCWjfLW9lglR/X+jZ1xLBk4ril4J/nVrYpD+JDrhxv8D2tKe3ol5gQe5iRxJxpKsQTvuSLDlnlsX7GA1Wg4ny2KkzQ8Grl2GS2jEKUJvLxiccRwJtFJ4U0K7IY7DhM1BXTcpYjd9t3fHLhESLXuTMeZqhnqvNLO45utUBX7GdYsqjN9SoTGeZ5vSVO3Wx34U6laL+eZdcjG9SHiheJl38vwvG+DcEZ6oN83swK32SPVOmy5KQ15aXk7VstrBT1AJYlHTw3yvMI3SE2jn0FL++2Uflghdy6lJLByJux2GQ8QH7c2NzR6MzUvNX06r+a+y/eih71VeyaCIU5wxSS5rVFHMUStrfcCNpVYbhcmo6lnxHQHgHTwjmEWRVGr82QB/S3ht9pWOsy+oEPuv1y8nJJS9xuhmB3JAhiGj0qpAMCPVxDDSu9jNZyuyeCTfqRPn0sxQjbfDio+BH8iay+m5XGOwm6FEpvIzetNMMbFV2/n+GC8S+249GvECQq8oyfRaYzNyi8X8BgmIx6Kc/gOTW+ciV1mbsB1dstXG0f8aJ0GSrUqsIbT26iqr+VZQY7tBvzPc4dSZD3hTrqJE1FhVArEmRo2KDvts9jDhB263x9asesrPRJCYG+xrreAygMjR9Eoywbgp10Ee+7PJkz5+t13KqFdWu3ZVVOulqNQOBHTWCOK/ybp2Jc5gu69NSN6QngPVhXy2cjUP6dqbbMvxOGVIXbH4CNaIH6dAS/fKChPmFf60icrNFsBZxaRdhybCep8cV4dzG82qvwNZ/cw2sG1S3DQQSvyiigcG8STUACFA+Uz+MXsR/pc4WNAl1F+u12/Ntsq9N8MU2FL2cHN1C8vpOeQeO6iFgUo4l6vjyf+TnRg9+8YKjTPMkewHMVDFt9XKxU3ylxODExuM8ruS/JXPqa5p+1Q9XSnnZnP4Oa+7si1eBbNdLBD1Cp4JPzFp0D2mVNYpGho4Z7LPmx+BeKiFlDh65xiZm919Ssi5SUDEVPnWb3ZG/NHKpyXtc1h6XXiRDBDGCuU/gDfOEK3CaV/+KJ+5XW0Ti6Z5lLjTXJqVXWpPbupib+w9M847QrHx1diFcfoVBPxEhuNOaMNy5hsE5B5IU0aJirI6j6jw21lnUxbOrTbqThIdQ/8g/7FiVy0HbF6sFNJfq1Us2iDy+jj+QXx6NwmcyTN2ma9faL03moHHryczIsfnMLDWQtEh/VtbSq0LhQvPlIkX1nIC9FbfUKVxNbmW2LFwbTtI1+/4llJPDBukbUV+n/H18alC87+94XZFALXrA9AdLbi0vIIE623N09BsxPftcecQh4wqkuwT4juBzJu9SbPOpHQIC3bVGirA11gCtwH0zU8tqk3eLDH6ohMqu5ejZzh8t+XJ8FkJgBtrZQbYvLkVrNp2WcdIcgKlN0Vi3pv0yFPQEFcE+0BvvgBvdK8IBU2Z05Xhqt24m7/9ENXCQ7PY8OWZcvb4="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000766 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
