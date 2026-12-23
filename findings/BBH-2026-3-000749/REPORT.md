# [BBH-2026-3-000749] S3 Low — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000749` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d176f0f2aaa5353bbb8970dcf04d78bfe65b370e93d9e7cd55d03d358930ed79` |
| **Plaintext Size** | `1344` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000749",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1344,
  "plaintext_sha256": "d176f0f2aaa5353bbb8970dcf04d78bfe65b370e93d9e7cd55d03d358930ed79",
  "salt_hex": "e795d9e17d6da64f767fb76308aef09620820ef0e76fa925fb9ec6289eee311d",
  "nonce_hex": "ee15a3f610ede67a151c5c47",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000749|2027-01-07T00:00:00Z|d176f0f2aaa5353bbb8970dcf04d78bfe65b370e93d9e7cd55d03d358930ed79",
  "ciphertext_b64": "+1t+B3RSO5dMO7dB7byDCmfGmPCXOQQhOfGUInmNNtLJObHc+BhvXQiooeyi6mqhwSm3+8aqJRGfLdu/M7bJ4G0FqUyCv3U1Z+SN+vMVJq+vaS2HnudZjvJaSdjeVyd/3taJ1/rfbkJrZMiV1QnThqyoxQjCycG2i2PDL1gL4NmHjNFF946kQAb/YXRdtnOdoFQz/kLaPXOzfXyByHxXIpFBLHnrTgTEberc2lSrY8r6vaMTMLphB1ozvNrWZlD2ybjZTtCTQvpO90n4ygWL/15fg+wFWMDfqS9c/sSbyWdLTy1J/l3XQu+uxiMIHdT+BHhPk6/85ZI5iwFEov7Q1esRd6j+Qe0oyw0vVciflsv5l/yJNJ8/81cmgrWuBJHFDIdWo/waFFU9JePv6BVw4WDKSWmpi4wUIvBmVpjfPqy3oCSkYkvPY/VzPSChH/S+9Hrh94O4tiEARjv55KL5PhAGCiGuILqs2YImirMczuonToZXrKx2lCobwdt8YgHxiMW3LX969wy3/yKINqZtCzGQ10P8H5tTLDAjFNj6P5+bOpK596YfNqr3o73+UC0KhsyRsb6432QI6Ub+W5IkvPNHKz3z8I4WnROWVSHMFxIvTyD2r2Fa57dx5zzujE7Rzr5Rkt7kQ6FKmYBdjToJh/3F7U0xPpEc9wyn0Me4NDcVZW4v9UAVo1h2mCWr6U72iJMy7DbJ23dct20e9ACeObKdPLqp9L0dBfjkFRz5zIldOs1SSnraAzDmDZPkR+yER3tZopT1d8E0WhZsxxoi7WhQ74uyORUy0ZbyTWZxdtfZwTGkAabPOW/loSEEOtzDj/wb+AAi/Xnl7CtEXaFarHpFP+Wm1C1YbVpZfLYTdkecEBaXA8GAQ7xLLA5l+/ekg0VOOLHB7iRl8UuPa2hF2N3MCERfKy1EJ7NwvqcIiNctm008+LPc4QEg9keO7grGhmUe/kzHIKtR0f7X8HjSdU8SxJR707gVWdo/XXRaBLqrxEfYwyUPIZtVTKNs28FIUrjL5PXcWwskcx0WJAJlcHDacW/ccBlIie/CrFkS9f8uPxpyZ5shNv8JQreglF1i/cSfu43s44sk2ky1DU6Ya7/w94FpxX4vDC9gzKFPekaEpErIL6ObeJStbb6+06A9zIXl79LgQbgluBNfmzD30xw2qgPBWjRv4te5DkfkIvSGvspojx9MwUwrVMZ6Jb9jDLLripa1rnb+A/eREe3d1g2yswNv5sNBjVelK167nQeGvDmhf0UoPl4GEAULiW3LBz+k3gVxMX0RPSGqbFPdt7HvBqN6RxqnyiPXuXIYlhkzlcDcTuY2DqZa6Jq1sotgcK3aLffDZHQSN3hpzedVqY1sRoDAjtveeOP97BH/Tbg7ATAIBX/lz5KWXEDqYTenPldOc9tofIwIhV1KH4zTGGhL8eG5SYB5U3OC8Bmq7qIal9X1Ny/OoqSNiSdaRFmS5mQCkAL409Kd25Q0UmMZnAoOAkMGYS3Ivk2fsS5ylXtG8sD25CqIdyDTU7slC6Xtn6Hn6UR4M5XBjeOpoDDdIFixL7cdXqjWg3pJ8rOCQhbAA9itqnr0Yz2YZY//bzZ9rYmOz+LiPrNHLPO7O/NXeBj3JtuILqzGF1wqzr2zr5JsV1/xy+BaRsgMCLi56Qcjw0hwEtRSr3+PVgVfc2ob1jYkyodDV3GF2878GQPBmgnU68iRkoYrs/bvHJSlXNVi+kK9xvN5n3LMYn3QlsDyVIEAi9g9T4dDZfdnVD5qrW3Ic5UlMUlIU0soWd9i+JXOzYfW+bR37sg4r/JmBWFBlQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000749 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```
