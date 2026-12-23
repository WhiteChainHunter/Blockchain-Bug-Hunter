# [BBH-2026-3-000576] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000576` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `acd36c1c93ab0759291474669c1ce42e2dd49d847bf55588717002a5529467cd` |
| **Plaintext Size** | `1252` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000576",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1252,
  "plaintext_sha256": "acd36c1c93ab0759291474669c1ce42e2dd49d847bf55588717002a5529467cd",
  "salt_hex": "f683c937f893dd62b0f4e9d3e4841b39ef023075c14cdfa611f6f85fa087b64a",
  "nonce_hex": "ae86448a48c4365eeeb0eb06",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000576|2027-06-23T00:00:00Z|acd36c1c93ab0759291474669c1ce42e2dd49d847bf55588717002a5529467cd",
  "ciphertext_b64": "6YSstBydaNEVsDuLBpqcIckkE+bo+mm7nafuuqudEpd/T3s6hXHGZp8TaeeLK6xWJMYbBnPHGQWnSqQXwbHWFSXRzryMNHDEsF1XWdp+38NLw9ilW5ldyv8k7quqnkdMqUqi9fvIcLIwU7vRjYXdfxIsVvoIYfRGbByoMf760voWHAkhKGJBfafeGOVKa0bvK0CV4B2eZ8LJbUto8YFUt+fDJ+IOxQe8hEnL9HpiVHSCI5CdLcXCk5mEgcy02EfJgX19znxURsEfQRN7QtVblkTIBPOhM+yJ/xIXktbrbrm3Z/7CtMOiMk3CsuZoboEJdOsvQ4NOyisiU2DUn9nJgMLWX0qh5j0pKqN2WLGLV140lDVkIgKAm+WCorwmm5JjGKS3IsWWP+JOi5TX5Z+u+2Nv9vbYDBeJ4iDN8eOuiifpxaMWgQjpow6YspjHsSmHdpaBUHOIcBipWiwOGUgP31W7mqj23g8YTXRF081xET2FXykIj+d+2ba5y1HIfKF9MrBqOw2WWDoA7Bu41avBbnYUKncbgiLWZdX2eok4RPeGNFM3UhIw/TDdZ1B+RxHMCJeP2r6ny2zaIA3kDLlfH8tQZ3irHAYEdn8CPEZJaFjAD4josqU3XZfhLz5GeckHoIhNw7r+bZnlMy6vixjuNXj9mI+DZeUZEdCwHgv5dstLsLsohkk7YAbGE/fcRy+DP90mxmUbay+sOutRaEa4/rLc0sT1iYrH04usHvFHisGcLzFW+2+vh3j9dD8fwXwkXDbs7ZjMu4jmyGXQfKLrApfro5c3NyjSRH60Iy+s9eEN4PBaPl3vxDX8s+X6s1I7rlGT1EKcBuKMupS3TAYq4Tj3+Q+tr9YY/F+wPPGgFk0RISMcuxetfqJxo9gLruUf+ZtVCwTBGriyfuguhngwe1CM3grURIe1N45FdyzixcMrVJ96vM8n9+IwEZ6jPvmZTL7rVxNNCpde8QVB96U+EASre+FQs4Q39A1aIlKQRKm7yx+CJXQTHmL4imFurIxMQI6jG8ilrJO6rcLGmga9y9F8l26giRo6uGqnLj7CZ7s+gAwAD5p1xBIj59grIsI0Gnyevr74BYXdD1BOj1RFLTV0pTzIvN0LvvoPut7P6Df/MVuVc76d3mW9wRGMgwR32NZP+Ig+VdPHNuKM8TYlY4s6sceQIRFl18EXyASVf30ey1w6bszv39TxyLHKuNU8J3O4aURJnNJVIHURdtDHMkhW43Bnh0mP2yVDRvmqAYJkp3G65WEqfv1n9JgK678gYw99Ln4AXBYAbAJCvlU+u980RDThaye1zf+BbhVXb7oE2yqRCnQRsYLxA+D+41f1WXzCB/C49z0IiW2mLB9v5fuhcqjv5MGNFMzHnROshawvD81EcoTR8SK2p+F0NdenyFC1X7ekt5AZ3AwCFtaQT2gWvGcudIjAnS0P03r/fTNkjjl/edDF0HgnpVjsOxaHGLXJ1mKk+vVI8TqXbDVJn73CbB8fTEqD4bQE8ssp+kdmYWkQrShbPjTMXhyK1FA5JU4J28BhnKpz5qpQgzt0+uVoCd8yxCfrRfxzgm1kRsKOlDjZSvFebxN8TsoWvTOh3JO8o9Wptsa+6zgC76Yj638qhM3522BoHjZpYZmJ+q+FzK685pc3JeiL4z0cHote6yyQlt1iqh0Yi8r/0DwnFAQixKk="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000576 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
