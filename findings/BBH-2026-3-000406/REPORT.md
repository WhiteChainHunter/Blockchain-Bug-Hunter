# [BBH-2026-3-000406] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000406` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `0d24e3cf2e866fdaec0053f491f04c093992b488508a463b744d492699f619cf` |
| **Plaintext Size** | `1190` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000406",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1190,
  "plaintext_sha256": "0d24e3cf2e866fdaec0053f491f04c093992b488508a463b744d492699f619cf",
  "salt_hex": "32239f98a10928923beccf4443b31366ab9ee16cee893e0597b3db51cb96db5d",
  "nonce_hex": "3d472763c21b3e0990cbf1cf",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000406|2027-01-07T00:00:00Z|0d24e3cf2e866fdaec0053f491f04c093992b488508a463b744d492699f619cf",
  "ciphertext_b64": "yGE2bJ7fpYf45sqr0s2g87dkQBHVzDdFjw9cmMGSnfRLdiMJrPap5XhSphhIeCDh/WIuPm3ZuL4/16eqy5nbK+2CTDM816Q7h+Fe/3Zzoml9xYXqww2wrhFyjmF1ZyHDbgaw7GZNUB5CUUCftoE35Ai7b871HOAh2RQnkzKRJkmAsN/vK47nCVNNc7WDgKUftyIxpMdD+aAZ5JLG6Bs7FMgUIPX842EsKj9pwasd2D8/4zfy6oFz+Sq2Rs/2t5TyFEP/2EToL+kcnxfE0UVEl3lqMTv/h70sK2xMhKj4Dm38Xjk4apW7EQ/46G39helzaVhS35eOT0ROVC2MZh61yXGvsU1KquGtaUp01ZdotNFwCK1zGZU8T3vhi/g0vd+Js/jeIh9O1PidZ6lyIn5YbTb9nCEb0xZzCrZkgznwYT3iJ/6NovfGVEFf2JGuDsNdXSzuSXiHV7yUQBi0JJtMzGhTVstbKaNAMk6kbiUbEudc9Drkdf50fkfc2+0MSdZoLK1ZKXqxcsGShlqLO4I8wOzP2dXXIjbHkUkZI8tWJFTIWZhgG70J0sZAp6Uwiq+UqJSJ+IPEZlZn5PpGZqt/gDNtF1xTkjNJGmW9Kt/BWQjYlHlNAbdb/4Z2wqcs5lK2q+TkLtQJw7jxdW/ym/S2IfsOkPFN0eYNkO3ev+V0olbM/FtKipdCU1qPIxR0o8aA3IkwX0kQhHW50+Z+jyMwUesTuo7S1GqOkYQ2Jn060wsc956JDi36axvij7UCwsL4kl7BGH9ltydP+l69FF2/XXH/m2TUzPfib+J5pwCcWImnGEJ0+dQz5hbb8wjv/mCcfkzSJwRX6wqeSWlUfmAG/DI7cF/ZvXfdW805zP7teFTVlEfiH8ZoB2N55lvTKRoWv5mfCTG7FvKAEb/McWasp/SaUTF4W678z6ar43YGecb40Y20lyXBtU9EUxIek6gLfsPygQdOhCpiWyoN/+lmTQ0C95P4qKcONk0W3/DBKaCetrveWkCvtEW8LFrUz1aDk1/tc54YqHXET1u64AM+RBdXfDBUzoOP87GtzNygUWBGAzhqXILikU/W7JL3W7vhuMeHR/QbItj5Q53+iiQLyjcoqGSLaGtSnCq93xh+3Af2afzYBCzccRwMz/i90BCqU6Tj3cMeTw+/dCTic5slrQ0DJ/ct+QliC1/hSYojAJh5yM18WzsG4Y0+j3Ju1bg3Bfa+dkw8QvPN0mxHg9VJ3nr0fT4iwVIa2peq7acvbnwHS8U4PhuG9p/aDI0cR8QNz+1MRrB/JXnIH9vhdnFer10EWvLP9tfJEpAzKS9qmG/ts/190gSZqEi2/ErRCjXsNSCzFNKuwM+FI2q9CxEE+TGSszwPQX4bHUTwFq9QNYIbeyb4FjFM2WOPPTSHlAt9+3abg4VvXw4Q9EPdcs3QzL1GjUwgnS+saqMAHVNoY5kJ8SXgsN2PYrWDASuj9cg0I87Sbkj1k09xvf1cu26H63tlb230n1Jldx2ui2vh/KAbtxyLBVOo0reRlCHOR2vbM8ijGAxft23uSQ5Eovh5Zoh9MwgoR3SUH0lm4wONTJbRSGDstOWQu8UiV7FiaXfKhg0N3LMY"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000406 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
