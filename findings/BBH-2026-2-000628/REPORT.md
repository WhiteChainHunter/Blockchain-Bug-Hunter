# [BBH-2026-2-000628] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000628` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fb636ccffd3f2446eb9e153dff8bff84aeaa3b84525409f1e9938bfe0cf0e905` |
| **Plaintext Size** | `1247` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000628",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1247,
  "plaintext_sha256": "fb636ccffd3f2446eb9e153dff8bff84aeaa3b84525409f1e9938bfe0cf0e905",
  "salt_hex": "b6755ed9ac2eee2c857aca2a7fbd10c90238de40dc0722237047b8a46857d6a2",
  "nonce_hex": "64491947271e9e4a3d219cba",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000628|2027-06-23T00:00:00Z|fb636ccffd3f2446eb9e153dff8bff84aeaa3b84525409f1e9938bfe0cf0e905",
  "ciphertext_b64": "ukE4NYXyQ80YZ28nUTotmcgu44yzs/05BesyDzH942nkZiIeD8rn3m3ZC3Ik7TZfNzTQVNYWMxeUqxpJOTaQh8w2ToBBqr/CtDAtlIri1o79xcxOBMu8rdG1KJPlwB1lM3m+y6P8r7QEwVB0UDru/elVFupYQvyHTwWGzX9Dqai9VtUzAofJJX3xdw4ogLnQIYV/PcUmM7XDpBY5yKTJztk1RVPy11AeDbj8tUi6EHlhjcQzh9z0YLzWCwJDA1VbtC4P4WHRXJ4GUkjzqZkRgoRaHNiZ3z02k7bE2h+MI6wceyOBgQOaGSmNr6FqfenWqoYPT2d90HN2gf+w8qxBRKaGu2j99s0GwrUWLG/qbIoxv8HiEl7U/4ffth6zS+SlAf6LK3zfxfEIJXXt+MvQCTB0U7SCpdRcjqJosXwWCC2yuwuPY2jC/nHMCJY+p3ioxY0rOogj+WyQ2p5e7ZXnbzheQb/hPmzis23c+0yfWxZCdhl02qsoKxm/RNDhnaKHvkCtBdhi3tqxHVopiCa63KK3IrRj6WMhW9vkRa1EyrTSueYNdDs9jUVVKRV0sM6NgrIl7RjoFgVtlAr1idVWlyjd2yrNCh65tZEj96nWRfTnMoKCfbyiFDTW8/JzpMWkjaYZkYJt7HTUFJJeMSnaiqk9aEi4C66oyDxbRnez60nv/Bcy7v3s3iGC6qg/oT3jx7V+yPkfWr2B/iV2aEsHSuV7QnaWeMPjxxvOQwG+RWOGBfwxzl1SRm0/quDfDfwb1vZpqfMw3UdIvDUl6WyyJt5irp9sLcP+hBvv70k8E1HLUX16ACZGg6nzpt8bVXXRWsnjNZXuEDMtaHwE4a1PnFk/BaEck6hzeVYSldwTXviLecjOchvOt9ZtocK7KC0CNdwyHPr0CkO70CYljmHlD+bPhKe3nTjcTlU/CcUAuBZmU2Oa3UcHCZDLM3hrurdIirwbvj0Tb6eo57WeVKBEFn0/1oMqHwpRKF9ogRHwMGx6QgbKnCUM9SUyMLffheYGO4X1b36pzV3UCFNSuuNkPTElWaSVwDjVnNUFEDLt7AebvGnp604KDBV42hmwwKZBG2g0jM4PsU55fikKuAqtJyINu9LtO1vgV7G/KIgI+3H/QOEPYZNvq1pQH+oNnuFuD1DVm6CGCLK6UO6wpKcHrUU5MZm1+erXJfED7bf/JN2NAA6PejZ/wM+SyI5zfplVfaCI2jKebRYb+8w2T/PKfPQoEJROrUkwk3wg61McaCL+j7aq3wvEiESpugPC9wN9H1eKGKr4t3BfA2JG4YILhMjxRMoXld+7ffXMMIBtj/SelbalJ8GQMFI/O6TaNnQUQA8vVivD0tQehx/Cx56ojdYor2Sw2plbkver9X1GUrBb4Md1TolRPnHMV7AYl/7s1t1yHMBdQF52vuEqPDkXizweb7C/0bF+hCyOtkcJrGTVlL9LhXmwvAdFa37igy+OqBJplsxDTbDMAbAK5CfO4Le6O3F7ycSLCfouflRisXBHrfg0pUVkcfP06cgqy7a1fb9AdH6aRsat79dxsIZXJANQ50kLVdMqLp0wpb9MAtc0uPqOg9gWN3RPpF1YYAj2oVdwNXCUU6Np7N4ciiiDGB/fV2qhKwWER4lMJ84DyVC6d6r33E2l/7hdj0m1kfQV0khJWl/tX3UOKpiBrqu/"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000628 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
