# [BBH-2026-3-000405] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000405` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`6d192757`](https://github.com/nervosnetwork/ckb/commit/6d192757aa2e4f34ebdc70b522614df259d920ce)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8807e1cadebc2756be24228b06c910fbf8d5000d8cfcdf904aba3a610237033a` |
| **Plaintext Size** | `1227` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000405",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1227,
  "plaintext_sha256": "8807e1cadebc2756be24228b06c910fbf8d5000d8cfcdf904aba3a610237033a",
  "salt_hex": "1aabafeb535d3bd0baacf78973f39397f6cf9ecd9b7aa4336e7eefc26c480898",
  "nonce_hex": "665a702a2f5f50432a0dae8c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000405|2027-01-07T00:00:00Z|8807e1cadebc2756be24228b06c910fbf8d5000d8cfcdf904aba3a610237033a",
  "ciphertext_b64": "CJ9bRLsj3jas30heejdj5/Wuwxh4cYpbGybGk6Ms2fTIL/VKy/lV66qwrNfq32sltJDczCTlopLsOF7fvpm+2FtLApavTge7fLBSOHtvdVWwQtXrifdcfAUg73VmO6cfjLroRphZov6xoiBi5/ExghaB1xIwnWE0a2SW6SbjbcLjGCCazruklDlupHYbmrTEhPqJtxQjoEfgmuZ4q6VzjrA6yBMSm7vXx20WSNiLyyhGMhOw4zAFQCBxJicXL6LYbp6RcfBMKxKeIlarOMOIQHFHTCxcO/MaZfPceQpBW3aSj/xHlejoVfAH65kDz6giVn1980l/dvwlQrzkHkYKG9Az3CMUix/+EXsA7iL39ZlInBxDs9JJBSKgzaqimOq0rEwvH0NiFm0+HuyCoLOFnsaaF+gLT2fvDm/pVjOMci2eg4fVcZ7ehdNOirDyg5Bd9sLc//Lfuviz3yWcBjnVHEEqjivyk5ijCT8zoMW2x6t4P+5nODEzqpmbUZmjUm7QYLCVejqhEL7wGGS4G/KDluqX/pDdcJsc2fhmMA/whOop7SGKO/x6rqaR5SSzNMuiVldvEfKbsIAjQTZlFVc2zkPP3wGz/XgVwlvry7C2+ZRF1C6eT+Ajf0M2K2i54hT80WqvlmNZTJ1Ks/ljfezVXjMQCa/qZGqUsXPFk4dUh++Ft4wGL05noR1oeBuP4QMdUpNfm6WuEmToprtTqSZfjTSFPvIdb8GC9Cc1VbdXHPQ5b9L1acj930hq5eFb2oxfnouynFoz+X94wUPOHOXvx4ET+fPOkj1xWK0AFbqliTIR1OgGtg5uRFETAzOChpcvitVmsZRz9ekcwgYphNMvA7WcZ8IDtpFFsZi9mx5VOODIODxlRNnd/8ScORHgVmje+EqLITvxcsC9lWxDG34ViwBk0QPqJk7IwcaS45xPNacSTXAZKAzHiR2qkPqjgAoDDOd2fPNbvZqM+b4FUfKIJGe6G8xc9+Nevw4dgpiYvZFkCExPcMWlPAPwWlqqWQAoDTfc2kH9uXeVrQfZDQqQQ63201yqIVO3JXKfJxhW2lRphnF75Tkarh6D9PbsfnQlPrq47I8isY32j5DtpCAS1dPZ0PPV5e9Jy0WqedGtvYSHAkvXNrV+3lGzHTou1dTLLXOVirFrfjkeHa7S7/jqVP59uZVT/nhWvL1LOL8/rt0tWlXykXyHsBa5NFxVSXmQDBFel/Niu2qRUvyTPWcBgiPnSHwLxvV7kHm7ox5kvGesaYrG2d3IaWMQf13YymSN395eYK3zZfIthBfY6Owqaid6BpJ3BuAgumpYGqELNbAtFcMgRGKsAm1NVNXgX6PD8WZKNx8Upvo7QpVZTK1FDyZtWXQsnew/YE0jrxJe6yaPYPa41PHgubE/MPwJR+dxrKNnXeqAqgOkQvYA4hZa3nVXoGofkZdDPjAYPHPpIODks4ipywgHwGYjAd0JEUJweHhG80JbsSgdMuIZNFbQmuJW79KwV2shqgsagnmYSfOwF4zp1U4EDca1s1SX/fSs1cQrleE10F93TGyWoneXQ1q/PSAiCIYVdRL0a3VsXC6Ejt/Bx/FdNxXjFUwhxepf8SKmU25YqJcyKTqxInhbbsU5gsj7TaVLikXq+UzcI6UVXrkqpteOBlTobg=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000405 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
