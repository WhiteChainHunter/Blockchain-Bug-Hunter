# [BBH-2026-2-000567] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000567` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `82d71959adbbb3db2ad2e6c16bb9499f1638e94f7de927832aa29e64acbb8938` |
| **Plaintext Size** | `1432` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000567",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1432,
  "plaintext_sha256": "82d71959adbbb3db2ad2e6c16bb9499f1638e94f7de927832aa29e64acbb8938",
  "salt_hex": "bac43a370210b131c4632e95731e12620bedf8cd1e3e34dd3c81dbb96c74e5f6",
  "nonce_hex": "14c1d90c21edacf683feb245",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000567|2027-06-23T00:00:00Z|82d71959adbbb3db2ad2e6c16bb9499f1638e94f7de927832aa29e64acbb8938",
  "ciphertext_b64": "pQ/C0vQro3iUdAJtpp7qVIBZUyUbCy2cIRlq370U6g9WRkoowvvCwwuLpTk3z6UMwtcEzdXMUsomEWl0BHr0zlKqflpuKnRGWWxAuj3Kix2rf7tyo53J8Y+Pk63k+H9qFvbj788oYi1f9a3MEo5NyF2m2q2ADhSRR+5c4TmpvPRk0UTUbkhr9syWP1kRvrCXTDhsYeC2nH1yahp5K3SUhSnAzgRraeGtIlG0DB2UR64a2EpFaPZ4u0a86t2Ue+3cv5T/ug/PwVovzIWBT8gMjxFYKmIsnZKc3OV3TQYwDACM0gakSXEGoJBYuDXF45PQDn2u8HmrfnKKdwD6RuJgVuWw3aUfT5R1eUx2JiO+6qvTRpi1nA3fjKEDksE/Z3rvtrntvckSBPcgP+rVx/2jdcMFhvz96gT/cpHiSAmIVcZwphCz/UArfphXsCFteVInfvMzTpJQ+Ba5L5mRVuk28PiO0EMJM5vgV/9G1TVeCUzYWKwE2YQKfAWX1pqCkLwgCFXmKTSj+wR7gjib3uV16NTSvr9Ra22OxOhm88Ps4VuLA6G2sFt++81dgUn9R7G7MIFaKXAkNg8/qmmnbtwnLOShSwdcVgtY9O5xczophp1xWil/ifhiVTUxK1n53aX/SI/qleTS9vt/gzE0Q+N5+fmqIAFM0hwetTQkcDwEbtJAwh3CD9VF1IJoF127Ay6xKcPH4OFZntVjS5PJLi6kp/69VVYjMNbxazYY/e6c3j/Xm8OBHP1mtqzY7XeNzay5Oadi+YQUJw69rhi0Aa1cztBAY68IbgDOyjsFsENDHzBUmJPbrloOQ0JJyDAPKTpxnfLnuMFpaWkPmnV3wtW2k0Bcm0SYF5//vjtD5BfPxuKUELNalFXa8JsFjhzHThgW8Dqmhaty9PGHNsgKWreSKgApWUL/2ehTIBRbKboYRFjN8vRTWxsd15V8dqmRNoyGDxuWOrWuvjX0H/0I3N+eLcMAH3Ps/9Ura9JfCzwV7E0OfOrYRVYh3HehF6RV8zY9+gL8DpbePF6Kl0UryXIei5qe9TCHnMMjnqTaONmjnbmARo2B8spTVL3gmZ3kVqnc1EkPw5M+hYigabQCXHftVRnMi485gDFyBkK01VRaCx9stcrmfnlVRieskRZkhNVxITb/53ONePOmm0P+Sk6KgtPGL9oRTYY8icgNDiqTncIuEND6Lowt6LqZNf+46O/1w598P7/o4oqeJMbFPigKiuQ4ULsGLMTUVyLU1uROs6n05piT+HDoDsPRBn7zfvZcCULippV84S4j5aPwnaxRQ8irg1jf3z52w078wxsGj43ZLdyRKRm86hqDUMfn54NW7sL92jFDsZETSCFYMlHoaxtyfE7qNDQs5odkIvijCrE7pXjOixi+Yc+ozC3PcrfNeMQ+2Jz1O65LOZHn64Sw7bW8ph86FCOQsVpNUXWq0FWhPSvz2rQ7q+S9QjVgZeTBRAxP7rYiKQydUoEEauCy+6ATDPdTZCNSeuLdPDraMk2dkdbfry6FtHH77U0Y46X+CM/taZ5++Tm5BKo29XxhcMNFmR1F+iW9kDOlEXOvf0ruVaiHwKZPCDXMEe2km/0pX1iu24o8bsit0UKOCHGbj6FdtmVS5K0k1+MWVhxsGae5rLqBRWdsKgTnE/2HMfyGHmSw5FYri0teANQ5DsLUmr1BYtkRQefcfARkqKOSE8Jnt5BbMARPjzg1nnkm/2gGqWftRifJc0wPkN3vxW3icS70ASHb8pTNzjxfdIQYTaxx5EXTwq+z+Tm8Tw9RsXHap1FmSgO0WWilDUrZ1sc97PH7thBiZWSiPyYHfEw4LvyX+XZ2KmLdUAGnzuudou+xebb1eODOrqD6MWGursyFEyxuwzS+jPEKlbJhLURw2saw1pQQ0oKGOkgBXEjrqZ0yKR0ZvrbjrNA="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000567 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
