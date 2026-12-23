# [BBH-2026-2-000368] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000368` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `f28124dca4d2e75540a348b1625c9102eb626eb8ae9db1c252dcfbd4a0db2438` |
| **Plaintext Size** | `1250` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000368",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1250,
  "plaintext_sha256": "f28124dca4d2e75540a348b1625c9102eb626eb8ae9db1c252dcfbd4a0db2438",
  "salt_hex": "d8efa4b93aaeb3c0213356682ea2762eb8bba06e36bd05760f33a146005097d3",
  "nonce_hex": "57923bcca2305ad15962aaaf",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000368|2027-06-23T00:00:00Z|f28124dca4d2e75540a348b1625c9102eb626eb8ae9db1c252dcfbd4a0db2438",
  "ciphertext_b64": "fnYgiHaeY2x/u6vTooZ3hwfCtKIFDStiT8AGGTWROU9mAHXRQIYDE1vKWzl2wAQdUqQcth7hXK9MqKevucMUguQJSDPoXeLhyRmD1Kwp/eN1uNdQmjIGMBC2GnunXCNrOC3SYMocwiz5RGuBJOZ/9ITOex/jC/YpKXLiSMBWSxyOlyjM34UUgbMdWaQdyRTUaU38rHYFk1+3wcgnlCX42VYKYPS8V4joUwdlq1/1/OitzR8wr6HGhpmQSkX/cOcXOcVlCo8sJyitWVO7hWdmvT1zQg2Zru3w2/jydXj3dNT+wxpDQXYssYMPVJQIuooCoPkIcke+6yEPkr6051WSzavsit0nrakxTHJtv99yuA/1X5guUe1/k1ja3oyRsFUpx3JILxaqrppGlcd4Twdq5l7Cffp7y5oD5CmZ9ihkAhHRp4VtVNoY8uv1m8dNuV/py5j89E5Ybbb3TkSS4/4o8BqtWdxa5ysvHJ2m9SYcK9Np+89/i7fC6LMcoqnDB+gCANqIe12y2Uq/6UXpFlklHqQW5oU5xR8ApYzeTM95/yJ3SD7pboe4mjVp4T+OBp+5aD6AiXY+ff4hnznrhA50CYuxG4KCs866OtrBesr2583gRYEpkafgjrbXi5Jipi4dnd6PWYQFiL9eiGASCJzv01Gp9tlNz9QLs1HHjn5Z3vRRX7f8gG6KJYlCNzxbllPW+07GGmn65KadwAtYUOobSiVNqa+xL/cxsqI69m8kzn/2DFUtbD7cKrjK7DV3XsN0WMtA4x2FJ8TWHPh7K/c5diLbZLJ7vHdQo9C7sBPuKFafy3/ySIx3ysVx730IC9fuFmg3dT3kqqvQXsHRB0OyI5kOncN3Ic71bx0kPDgjJE3gJiyx24XOu8sIhaeKMH4PJZ2MhaOk1U/6m03ENr9UnzkIETJ9pJ3IeFI64m7gIcoO9E99vSOzXaq7LNxpCSXzvzGlVLgzm0T9njNH7HwNkE8dzJ4Bj0J+mjvHQCynA2PfCC3eaYbNNcGfetf8Q10YIJG2YB2OFtHkbArA/C92Sv3OPb+5q3/jyLDjJqMnj+yGDnVHpdUkDXxA59r3cDec/r2wJ/+p4L8jcrJYoRacbF2s+i8vEq3XL088R8Y9CLnsV4j03tM7W6P+E9ofKUTGt88xCXjD3YyhHHxIdPL9yX8qIURdSnviQSj3q1NuJRHqmSZgGa7DMHjOzQeSviRrwnw/9EK1Xmc1J/uWdqBjDSfMl/HAmidT59pojjTKPNW43eDZ3r5EYY6PyhacHQQMsibRY4gza+d+AnTL2+g2SbyCf5d6oj5wA116V7DqDq/MkQOd8PGhaWW0p+slDS2LnNVJt+aUWKAaw85ejf2d9NpK4B1jXqDCtTVq3A1hhCwctxZUG5TcK/JFuPXjSqJqYfA3ARp/oFI8JnmPR2KF8a2wx4yLi0h4QahkgIkJGyDINAo/WIX7SvX/D17jf7IlFRYq8AMRQkMY32bEze4By78jowB46MMeKhi0/8ZDCtgfgcwzCmqlW9M6IY2/Mj+P95lsF4+f/qrak8MZNt4KP7T4pyi7hM2pOyEXFStYkZK9aJMGvdsG6KsEYyZ0nP1SISMWJQlsjpYWcCA3afDxZEUSjN8btA049CVbncyZAKMfJ9CCrwIvzR0QyMNnQmw75zxwLAENouCmToh2bMUrKKaR"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000368 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
