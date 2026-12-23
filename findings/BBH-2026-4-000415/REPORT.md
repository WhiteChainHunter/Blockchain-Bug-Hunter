# [BBH-2026-4-000415] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000415` |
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
| **Plaintext Commitment (`SHA-256`)** | `1194bbd9237c2239d83db852fc281c064a94ad8c0576d58d42fb8d59644032ff` |
| **Plaintext Size** | `1018` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000415",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1018,
  "plaintext_sha256": "1194bbd9237c2239d83db852fc281c064a94ad8c0576d58d42fb8d59644032ff",
  "salt_hex": "2142ecaeaccdb4ce4e4493d89f0b0cb51949c0b8320420c84084732ab9718267",
  "nonce_hex": "68969d620b100e1ccb6d52bf",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000415|2027-01-07T00:00:00Z|1194bbd9237c2239d83db852fc281c064a94ad8c0576d58d42fb8d59644032ff",
  "ciphertext_b64": "kClRJE2qBupMfqPpzfdUlgFcOqM3da1pLuGCD+3IN2hB9H0ZZADhp4epNEZKPivUjnKuFrUvlttmg59i50RqZGMB0psUruz8miBOATtyApgDx7pVoHyPrIlxRCB9HZ4DWTbCUu4/9OfK2ChS3z/lJJMU5LnV5wJPcBDV1FAk0ElxhZZqnwePIDQBNoWuq9+mt3P09HqJvSDY7rQgE1n9GwaTwaCSKIv/HehwlcDtw1T38kT9d+hFQORnOYy/p0S7KkP9Mjt/aLqKSkB2DbuQnlAEoTUyU4I7uyOaBWtVxDYpfxiKjpyjHUoKK6/h2cfUSe1fIRiA36caLp1arTPoQ9VCWfTWjf5PdiOmFDR99YLPCRhepZ4WfNIlkryn0P8ztGsqIUtY6AZcj6g481JU92uBEcqaExonb6lI0cnnqABDCxYIKs/Yk6/4xXc5rt9jd4PnoKDKo6tU2TJVSuXI2+Oysc3T0If12qQAtnYzMkhMXSySkZ5QR/Z7dRTE64LzXPa4YxarNOXZ2nUrqhT81f0FR2WsTmZASZeJzjy1eGouPY1RxXdSXEcYkF8ta7J/UWP33ecUqpZ1XkJ4LyIv5zkAGax1GV7sAuAnI6h8EDhCqXSXY7+4IfwwK35piU3TEZwaMY8qec8Pkex0Ae01XrZkcm/QPhV3CvvcEF20S/nbAYO3vUzH129h0Is1+nH7MTGgRG3DKU6CsnK7YQ9FdFtZYSCxxLskiWwUFg1OnRdr4M855xWXYA1t88MNzvDa8vAvBZqj9vDOLlMqo7BpCrw+6hO8HWM3IPjAL89bf4DixpdqS33LxH/bmPGVaj8BVJ2GfX7BZoV0Y0QJreFt/giQmLuaPWyQbPvXe2pPAlouiLxdg1U4qJjs23szUgMS/iDGQHaLQ3fEd7CuUp54iaKwxaGc7az9WHMGK3VlzdOkIYl7nwVQZcbh+FVhPiAMK/MMH+IMf2gtmXLLd8VtLpGPBiN10Zg+Fflp2fyTvFf5okd5Goqt997c8s9tzRSvQ+vqWjesbKtdNuuF/1B/KrfbQ6Kg/R6G8i49kvD4RugUPOiNk0ZDRs2sJ/CkhP3Wb4ntUL66DyyWNODlFqGuthHjNBjQO/+PO2uS67GUhGWKt3a4jzY8cO9saz3h5x6CxmiGvhkCwuw041QNwSZePhjd+s7ExLdaHxXEkqoLuSuKiz0LSBtabTs23Q/NiE1gBgNsREZogQxtRrfdfMp/8F+BAqJ4GHJlIY073T2u/bkQm4orZbx4jTszIo3Hqrq/AD7JhE+XvsRarZrQbvEtPes7VwSTLIfLLBHfSPWNLEL3O2iGSPE6eEwGUCdGua5OEOWSSi4vlMsMm9uqyeiIVkMXaIKGDvinsTc="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000415 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
