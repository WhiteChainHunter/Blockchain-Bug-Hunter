# [BBH-2026-2-000396] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000396` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`1e39891a`](https://github.com/nervosnetwork/ckb/commit/1e39891a2cd05f3a16d38dff30854392fcfce121)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5e1ff304ea3bb16cdb67e8624b4000e93da1e843115ae68925241cdef98cec75` |
| **Plaintext Size** | `1336` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000396",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1336,
  "plaintext_sha256": "5e1ff304ea3bb16cdb67e8624b4000e93da1e843115ae68925241cdef98cec75",
  "salt_hex": "b788bf9b8699c21bf409e7ae90ac36de5e8434096bd650c05a13aaeacd85d865",
  "nonce_hex": "23c18201f16ddd00218c7831",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000396|2027-01-07T00:00:00Z|5e1ff304ea3bb16cdb67e8624b4000e93da1e843115ae68925241cdef98cec75",
  "ciphertext_b64": "EfOhAwHXFDuS/+QirlSeamGgTjddu1I/3SIJVMxF0qgLkIIhazWWKPzfB0WXXxIgCHpqeo5ZuweF5CPz03oSU/T5oE9h5LCVKWqJ7VIHUfHb5reMaPJ5NJQBR5r82XSclcgkpgdFOzEgp9nyVJWwtE/TMQp+KP+MEQkwvHLiYWT51uRPzevInapcD5P98ZXJWf+cufTNummic1GTcGFJtlR2R/YPmNY0ZrJfsnCCK48I3cIAD0E/GFHY4/GlBxuLwbUn40EGfGa2Q3mCC6h2lQOw8Iw75r6Q1rAierI0CuDGSBH4vRumPirHNePEPk1NPMkOsda0CbrQhvVFpnd1g87IVQfOMU2HvYx949YcIyWPEalqaBp39HbEcSKVp3n5OHrLc9gCH+m098TCANm2IbtdLDrf8Vw3Z8KiX9Dg1/2gxVmZ564t9l2FcQixagUnbiFlIfJNqXrSIEh8Q89ZK7P7EXtEQpnWy2pYIiRhFwwZcHyS46X6jWHM+Nqttp8A21JoQ/IUrkMkdY04Zg5yN5Me6/9h4fWRuerENIqld63meXOCzyZL42EaO+Hmcxx4NbYTIeOjjTGC19R2laRPmb2H8DgCVSBA/DSkelo2r0Tv7l5X2kUd8Oraa+raiQTK0hqffIUXelmA7TcClDe7orH4mBy3LACmxCccfu35hRkQevBfg10T6ObX6QNE0w41NZ2CvHuy+z8sc4RkeLxv41053YmqIFBap/jI1sOPvuX1Qwv0Log4pk0VepVX9jlMiLdMM6HgeaTIH+ngcYna7Z257t5wPBuZgInu2exKtym3gLmHGaXO8/0uk6QeXf8JbNzlXEQcuEVQv2syMo2rsDvky5HNwipO6cTehbyjk8Oo2wH5IvzePmGQvHdzUtinoPgT7Bn3GvyaJ03gVNtR3mY8WCPtddkTuuqbRV2Ws1luFn47WMiQCQjAnwqXdQcz0OHO+efoQyoxlVRw1v3r6kwmthWZpJ06co1K3wDP/bT0rGUYT75tLUQKFP8eq4B/Gwnm8c6PpYQHt3+zg2doZnWoGin1pHjRphFLbMOvPStVRd8i8NYso2uE4CxvX+fwSs8BE4Q6JL58cOvDuj3C7tuamjnJFkDOeNA5rqdLpC5fHH6SJesqw0cEtlpPEf43YvWJpM3/CzVSMlxAXs880OPvSln7Z0FVuUyJK9jAe9MUQEigICT4RwomfvQ/0l2/7PF839+w3omENKQd6R+zAfE4KJKJ9b8itiCNhl025AqQCsZkVKD8kRgbqgpFIgm8xg/pGDmSbMKrX+QUC70ljjbreQypDhoQzZpKGUd1bbWCUVXc/sbFIybDa0zM4AMFSk1nAu142whdQKBOMLZ5rdY+KSwJVUpBnsoyvtcdleweycCVNHu07HOYZSu8FS6fn7oOkCKkO3R2gRp/vCXmTrWalJEnhbmHun1te2p6XziazH3RByoIYcJ8QtPN9uPsmIxTQBIhqD3Re9j1GwXROXMfY7kNk8oqwIf2k1y4TP/2SGEc2nF/DqUCvnmCLncFA4u7ORNtCieTNTFgXVld0Q88nQtgVjKQ3W+6GCfu/IlpvAZxMCW6eN00VMHg4fKmXvRCgO0C9WfdXSVz16vdiISWuuRSxFBZWL/WtYeN86tceksV7B9lEPP0zrDdJ93b1ecBk9FBiUR3Mvv/zQQXyjyWBiS4DcXpoFWp7Fu/mosTnDTS3JE6EYc2hYyPQseMedC/wsemreNAbzuu4Bd9Rx76p+ye4dEcWAlx5x3KCg5wpImoICm7rI+6NKAvG72fL8RenHdPcNs="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000396 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
