# [BBH-2026-3-000378] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000378` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `661263edd4b52a3b311573588fba7c2e8202109a23e26a19fa03a6d194d4b719` |
| **Plaintext Size** | `1131` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000378",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1131,
  "plaintext_sha256": "661263edd4b52a3b311573588fba7c2e8202109a23e26a19fa03a6d194d4b719",
  "salt_hex": "4fa05e83f738404fd076363791ec5a135eb723a50e5f2877a3701d48a57e4625",
  "nonce_hex": "2022d125f6f46421ecdbc03b",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000378|2027-06-23T00:00:00Z|661263edd4b52a3b311573588fba7c2e8202109a23e26a19fa03a6d194d4b719",
  "ciphertext_b64": "/Mjd9PBUfSuHb2g3pCfPfJOvOS76s1P56PXh5LLG8OCNMTp4yAK5GkeW06yEF/dH2bqU6lj2UL/ka0cAk3mOFhTiPBXrMO9ciaoAGTvbrR65PROORqsTYu+9sgJ4W0REPLwlTLh/u/IugvV35Q6Y2J2NWg9C7642DKGLkfIcPHDYqdhH1uoBYXX3UWq8KslSc/enUSMVi10rdqf6HXncVLQuBsS4ixok/gUKsN+PneUtNhYKt5L6fcJWADRmAQPw22iuNHg5/ZRJJzXk2XlkB3u1U6S7SB21yYsdxv1h0UqiS5UQS2jN79isiehsE2vew7R5FqfQZkSnKZBXjvwWr6G9j9JQe5rYlE/Ur39BKzpyYzH2MwE+ivWW9UP/tGTs13DQ5obO8GaCLZgKOCjD1DfvsuiyscGsIyfur3p7sDtLtJ//WLAEX2d+R7cVMGEL7d5QqcCQJVDLpGCTmzbOMKM1TDP5bsTB5Oqda++JFqkmksdhhV0hwH/EC0nbrERqKpr3vmIJ2IsipnoeQs6TmDK5aa43silDRjxgN3kRwInfvpqNTaoPx66hyT9n4l9DgT3FwJIQ1nQP3gQd4B6eGQYQleWBvwvFsRIVI/k1vp+uE4SASSoc/s0jLmcE83y44h7Kncqf6hl+QnOUzkxd1pqNlV+Qwb7sBFWsEvWOtZJWSuEcrPU/mvtFPDRSZW0Hx5XQb1Bvch3VKH6kQSnoDHy4MJP99D0yfoD6sYMiJI3ljBneSd/IQQiKAaE9f9YMpIGVQV+D/KzyuHx17nEq51vUfaulIPGgJigMQHVEUM8Evp90Hqi3rYYE0nkMcf5G+IpH6G+efsJV9FTUqBwsyitprtT+kdYfJdQk5phN56JYOHL/Pui98Rt5JdM/D12yQwy2XoqbTIUcSbnEtSm9qHy8RQNfi6saIp8LK76oTkhSdOfxs34Vrmgh9cblmOX+ybsRjh03ERZMW6Vi5VvJsoF5fIc9dMS27jWzoId/fT7IGTvgqDSfVmxJ5lnm921g2Nfy/+Ei5aOgN7dSvIKn1zlvX2g0DjRdoTYw81gMcQTbjNtK5QUvG4GLidXpZLbDxGGHHOO8myMF3Mbt9QskHYDtLhbhZCZqsydOy5Z1v94yJ7X1SsHvrMhU8VA2QaOmYb4eafirfUs2C3yjgDM1M+ptv+jmNqR/xVZseYGy3ls20mpIpolD8w2L79jpSYhqk5bDIHHvO2nqiW+CT2KfguAc5jYQy0xYe5FRiTF/SbHA4tA8ERBvJ0Sf9bnvnMkOBrtHRpnfSCx86QrbNa5k8nlFlDVmOnqwcDuQ0y+aREx4fj8ual2D+weE2tp8NUbVDZdY8oDkFUD6tLZb9L0negNXiYp/2bPU9dZI+GmIljNGESJov0P0TQJ2VaTwqf+FXN2MOdSWDDLea2oGTGRQpV0hsUAelNe7f663hrtblKlxK1DxW+cIr5WrDlhO4QSYpdYBlm0oBxMxmxKcO3uDO/j2w79/VeBe056UK6xtv0g8fxRBuF+FmnfBmw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000378 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
