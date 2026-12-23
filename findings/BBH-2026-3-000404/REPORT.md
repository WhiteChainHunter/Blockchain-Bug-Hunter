# [BBH-2026-3-000404] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000404` |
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
| **Plaintext Commitment (`SHA-256`)** | `47b0eddcc1f0e4391e22efc877197d7d1d34f394bab5e258cfe039d911772aee` |
| **Plaintext Size** | `1219` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000404",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1219,
  "plaintext_sha256": "47b0eddcc1f0e4391e22efc877197d7d1d34f394bab5e258cfe039d911772aee",
  "salt_hex": "5f0b06a1fb45ee4db4972f68ae9f9d01a119700db41058991618bf16ddda705c",
  "nonce_hex": "0a56a11b800c291a73beef75",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000404|2027-01-07T00:00:00Z|47b0eddcc1f0e4391e22efc877197d7d1d34f394bab5e258cfe039d911772aee",
  "ciphertext_b64": "euE/IAXHhwRPr6uXv0DZl2pSJlQsWit7EQIMueHQadOOnYAEttFZ0nMqTDU/3qdJDzdDbe93bnyFrQZx4CXgnFJYm69vslVwq1dvUiOPCzuwFeXTW/Jr+x+YWZqqIJ/Hj3B1HPWF9uklKqYbp/KkXkeImRpmekwF3Jigk6V/C0s4R8V6AXwbQ0fOyKONogGF4hrS7gmUeGnTvOBBznN1jcFPsCUZnT6Ih/JvJNsZZEw8xUqBRgKwplAwYU/ui3ozocFcGDhDdA/9XAz9GrOOrzIv15OkdkceavwapodzYsSPs/CHqjaPXneP7Vq34xuHOWZzX/ONiUfMT/eSxx/8xGgZhLcKrb8Tv+AMIrUevJTUmixotUjzeqF6fTDHk94FJYBy1X6B/QTrcMiF00mBIgr9QhOy0G+3Lap1KIdfZCeTIhamtB/eGgHk7HgY29Upd65caoygdMwK9D3Dup1y+A+O+85TCX/L/wo1i1+Eo9lVeK34YmTrZgSEq6H+B0OMbcKGevIbumS/FKbfELKApIBIuskK0y6WZPnLWHian8/GDXYEf5pQRQytWIM9E+xqYSWaKuK3bf+YCG5wEyLI636g9F8hD7h9jaS9tNrHxjjTVY+sh+xjozZZuoqlcKgK7JZzLR2V1s0DCiLyrHKMJaEkrQ3AZDIltVHSTxBVicQZ1a56cSaj8plZPhxo66Q/i5F9K0VazMtwr/T01BEk7WHtNjRrZUrY7VxXZbaC/AuNxNyS2XS0Ryf2845M4y//i5gZs4scj53KzFkd0DJSeF4PabGr+Sy/kkMducKiev7Zl4EAh40AZX0Wx02sDMEkNoHNV3lohl7OocXxb0tWnvVVQsnApjVaTTYP2BPxkRwTSpjv1Tu+7r6zzzD/VOQWwZslr4lHGDGpEMLZlDSIWQiZo70VUnkOLLOshb2HMeS9pNbXTp/pp5y5TmGMvZWxgFC5TAJkHXUWpjv/YBifcrDzliwcbqnZCqN54Bj0DPbfzZ5kMyXTG6+RBicBsLfj4Umoizz6HrdRb/vtL2aYbAL+Z3u4catRh3aMOXDPjsOy6KuNWvJRcHy6MeT2pgtci0MvlEnVY+HKKElmujPa+unJ/4ODhCqCvm9JyVKtsPibAi/dndHcX+YYWKzqD0MzQrqsht1pP8v+o7+rIugvRHiHDIzTxTFQkij49oTVj0f7xTIZuZBP+k2U4lUAupB/VmS6JVvqwICy7Hw9C+ne8AnpbFMJnklmztdiG5Bf54u2eFu4lPOrhcCvsmWdjAIlTGlVnyxcsYcdUqiHu7QoBXkeSCktN7irITEYaF9e9pNLxinTT1N4b2s042qZKJT8wbjvwxyH6vJTmWYhpo1FlZccJWsfC9xPIot6ilpk3KJNZ2IJW7vHcvxcgxdZgLd5PvutsGHfVxWPjRNuQLtbC8J1MaGxjjJqgXY6kGyHFG49Ng8yof6rPLI8jnkwB5JIFEuHistVzOh8V+eV853aOvualWTYzlumh1SvcBJ/EQZJ5BfF7L7LE9EfVJIuB1dXSMbkf2GLiGEczqeBcFCdG6WXdSprQ7cy8VgXT7SUOvGSxpdqXvoitpLQr16DJXgxmpwfFfdnRr2zmpcIW/sswa2ofDLszeJ2/gmR5Yt1gXSJ2EU="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000404 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
