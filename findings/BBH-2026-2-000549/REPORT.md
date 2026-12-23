# [BBH-2026-2-000549] S2 Medium — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000549` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a5bfeed6f2f0dd599352d10c569a848e0c2a8daf62f554da082a7ef181e959dc` |
| **Plaintext Size** | `1303` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000549",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1303,
  "plaintext_sha256": "a5bfeed6f2f0dd599352d10c569a848e0c2a8daf62f554da082a7ef181e959dc",
  "salt_hex": "f52e9b14d79527978bdc9a01b79c24362a1b11efff7b9fe29c5ee69d82a28445",
  "nonce_hex": "495437f758f0b14b9b64461c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000549|2027-06-23T00:00:00Z|a5bfeed6f2f0dd599352d10c569a848e0c2a8daf62f554da082a7ef181e959dc",
  "ciphertext_b64": "yIZRZZ7aNxdhi+KECdDM/SpX/yfpkocPDOKw5q0C24cUd/MFakwIve7T+B7XQoWOU7K5PmEIPS0D5d/tby2isiidQ6nzIQp0xXBUawLGUhH56HhlD/i977vWISnj1UvAJ5p8kQIYzNPH/Y0DlRqh/V01YUt3rlqCCeSZ7tluroeNolTjp/8oK684jv5QE7Gl5RLA2jSZEg2NQkLQHjnvSd9qm9uTam7xcDWGIpWuLwSq+UX4gE8qnWweitKKFgDp1FUGm7KwMPCMeHb0Gh8/DGldvBnWOsM910ywGt7LUFv3bqSDZQsr3csPAIxBBC8NM7XBFGAxPeegiOTRKrBNp41UB2223ddvnsN0kqwmJSKsxQJ46AbO4cMFrUeLfly0MvEbe6TJYh5nTZU2hQRgBkaoacXNW9MWG6nI+W6YBrdaPOnPSr+PlCUuDp/q0AmP5DRTT46Ah1LnBu+VBQ2SeqCNgjVpsLk9WNxJa9/ge65KlMx0/GMWZu2g/VcPePZX9ftVpUzIgAdnGaaHMQgv+5qhdYWkxFnKtqnesSwd0bsfc38/U3cb85K1zQvB5EGbpyipsYWdv2Vg1Qd16vu6epztC0tfRON6znGNDtHuY4Yv4GMINEUEvDX6PCGMZ853BuOt8NxpIN7OW6jaGRY3pyYTM9o2Q+57laP0Wl6bgEv8Vu5YHEu+2atYDONb+xRZuvfncPfKNlwtug+LPn/s2Lsp+ghp6CWmbFt4xzWnQy0Yc1loaFQJUgCPoLXHJqmcE+1c7Biu3tyRnVv9Deq7h5FFK3vPfnu42iS0kfiMDusntXmXQ1f1p8iIo/aD8V2woUs3IQM3jBSXf3eOjMYNyefROwxYlpgfX35T1O00v56u32aElULe5tdetZqIjZJrcacZ69/J/PmxY379wu33VTZe/m8rmxn+kZiq0DkwEdfgak2ZU+LGT7Zwir9lA/ejoeCM8+tbBxlomzaes8FZ+1k7UHdTC141J5ARujdEw0mel2pSBQKOL1tqvDMjv2dMBc3cfxKtl69ZWX9fbCfIOrYJekN94nfC11/qAdFPGzQDpDvR+fIiNKuK+qtsdAOw4BbTfdWGbM9S65gd8X1jqCeYpq48z48u5dw5/6+1S0Mm5DZ/uGyNh8mPLLAEWpB2q8yFWfFJsefILSXqzfHdBxjTGv9GHXsctIuzax9n9L071O0jgPScwX4hCSGUjCuRoMmk5tkt0LmWNHeJfWQBui4QOARe3lbOyIpSWF6JEFwUnB/vjB5TO2DYMCmaH5PZk5bjs2Fe6imKkFTJzYJd2ngpXz9Su2fcgUKsmr6QHrfQhvT9hQcyuXDcZsbyhA+RlFng2Ui7T9FLOdzvbATZIUhMBKmWoBIiTV+cZZcufYWPZEmn7qoFMYdpyX/da7waz/7GJi9TDbKVuzk64HXMjGFbuo/tTGYkPwTs9o6L2J29gJEIafOG7H0cr7UEdTFTp7gv3VUZHrkW+zQXQcu5ZEtSkNVwIxad/fn+oRmQSgZqIsjzKOHf9ub73Bk5ZI2ZAADlA1SLq9iHCaF9AmjG5PxtQLvX4GWmALW6q/DHZfHejgXw4hvcn3G4Jb6EbCc4CaBEY2Nyqo/cO2EF/7ukTMF3JEFse3mEGINIkCkmv8ZLu1L3XycM+clPFjdWpf2nRFk4TCyYSIYNjoI3m164gUWWqGR0xONwUzg9Vyuf0+Ep6wii8EMh0mXWC46HdmBD4K0QyR/AzDNzroP9HHVA3LDa1cp0xEU="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000549 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
