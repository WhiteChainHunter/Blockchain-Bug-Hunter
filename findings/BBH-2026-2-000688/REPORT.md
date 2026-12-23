# [BBH-2026-2-000688] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000688` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e9145081866b80ae2ba3511d73b4a9a3c8140be84d6dff0e8957e4ab43923e7c` |
| **Plaintext Size** | `3091` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000688",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3091,
  "plaintext_sha256": "e9145081866b80ae2ba3511d73b4a9a3c8140be84d6dff0e8957e4ab43923e7c",
  "salt_hex": "a8790085bf671bc636be3bd7877a56677135266477d1dbe80714b297f3066848",
  "nonce_hex": "b7342d65efe606f51ed42391",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000688|2027-06-23T00:00:00Z|e9145081866b80ae2ba3511d73b4a9a3c8140be84d6dff0e8957e4ab43923e7c",
  "ciphertext_b64": "MQGFn9e5Zo+IgZS8Ap4o25+RsISParUtNt4owVdBkVcXsWmhWK+q9Abu0qFC8O7RqE5EcIAIFZDgCEXyiJsZyTC4IeNq8GpZw7pN1ECgg1dIHQxPGcya9cf6AYP6lGPWgOHUNf8zg2YXcvYSemm7SscWvoh+aFgVhISPHS1RnX9LGFQ8OR3tYdKSc/RNP1sBPQRzl92buPe6tVwM4N7FZhBQHPtYK5+BRP4mevKa50dca1ez22qH1iCs1yucTeqYf6w5of9xL64yxBIvFLlUyiapvVyJTdRQpxiGDGq0GPF43TMN3uZxoJuKe6ADjxghGhEikWtgMUmoPBSd4bLOKMRjt5Kw+hkt8EZXYsgJT1RfBzZatKL/PWsR+SXNN35J/rzfk/c+Pru94FcpqC3D0Wc1ZTm1tU+zcbBE9vTY9B+ujsXRUf46YFYJgqXYBYaAXepASrNVV8dCLtTTHSOR8S6iPRN+mJKixdsCFcR9ncsxBEwZjmn8xsyPcPVHpwY8enfPlTpusmqcX+cQTMdPWkbFgfAHMEdUSEE02QZIVoG05v9NEkAJUCPeTRWnLsErqYAPvTZo3pdvQcWZxVgBfZl8j67GRAbOlf/BZ+7AGfN37SDFiwdARuIOMqqoWSxbhbAHYt7200ehFK9qX0adAqhVZstb4VdJLI126RhFd+XZw5t8/ggsu/Snv48npDe7oQv0he0pnDQXHd7mTQ/70ro0TBWPZhmQ+v8cSYWgXLDWu5j9X5i0W1D9n4pWLaFCuuxWXk2OhzAc8xTe54dOBTJ7MR07Z6NBWgYB1DEnpzmAIRf12t22ut7En+Bvd1pxVueruh6ydLQLA5xRK8r7ctYLkyMyXbgdI5zi4P4LG+c59eRp3PtEQ6a6iMAEZBnmWaZJncEtgEZ8I5mxTCQIsY1CDZND+R6dOgu7aKPCk5X9KTc9i9n2IBjfMpqW60+YvM2l6ow5e6P/H+6GbsHx93GYfJ2a9OgdJIrwDskRMHyMCUOTYV1a9pZU0C9sK3v9O/AV1TLg6qW99VzhM1f0VSxzR60xScM9i68lfzLaUHueNAIyAlNHnOFVySDb8O54jqAsvlUQWEY1SzEcTMsBojrPJROyzn3BwAbEeuhOmidlQOTHMNZeNKiwb/nznYT1rKVIfaD4iYhAqK1Y4+z6LZBdWzOwumruTVZ01iGJbWkB3z+qAXbyl3Rn59cJWEL+qd3f20QjG0GYoZLLwL8gUXJ3m8grVWnmTZ0ub1pcEPUi87F+GEf+YoMYJDpgVXvyZb6KNQOPEoXnaCurk6PP+7+tg3Tjrm6R5WCNHy6T6hIYK7M6nV1JMgb5V684+ofCDvR9Y2ZzccaVcohdwy3kAoGwfsq1qha+EfhQGjOz+X1UbWFRc9YkDJ4bX29MkMdcmCnFHW9hYAW72M7crgQvhIbj7sWo4Q7CiD5k9/bEJihEyv6Znvf7BQi5x45kNXORWVssu2/zHRkd9uEkQtEOpiHplOeOKZwqVknX6JRJXIkRxBqYT97LM2RbwTvSO0+1Ah5TlnPsRDhny2FBCFVqw8IdBWQXL6/Ry9s3DhEUzmpifTJgEXY830H8g7Ix3wowyoKHT91IG0ghN2XC5+LsIOpDtyT4ixynqCvpOTCDBHqEnBnWw/VkBllPeYP60slqwK+Kus/RBuybXBKqq0BmYtroiKOJZUk1uika1iidaV05BLm2iL48X1rVD5vXRwSXuF6s03yKWkJ4aGkpPEwA5/ccHQzvzCQ2rsUehMzXWF7YUA9iXX+mfH59kGWfshaq+3/U4CJwjCwFn11bE7Wi6HNNqj40ocpPjmldG9UYaP/Cj49hXKYwIWG3EY6Sc9Y4x5VRTSUu865zfWeKK/LB6nL6x4JbMiOCAjX6mxhMzK2nGPyI4uSsFE8GiviXN9Vsu3FeVFRSUGRhjnBM+0rW09MZSwuaZGvMtyQdQ9hYyBmp17lCKzvaZz/eF/zVCnl1Dyk4fLxGcEFl3lkMmoKgwTTVEg+RqcCYkGM01ABL6HvcHuqHqSN9MM9OsySrN1wzn0qc4E350dLc0hpwVK19P5yrvbDqu/BgOOLNP9GCsC+nfGYhuFjRwK62gUBwjh5BdWEVahHO2vPNDk8ZTx8zfa+b0i0X4nIqo2y+E4HwkfImQHUKPqjxgml4PS6fOrkqzooRC2Rtgy4T8/KUJQ4hAO2dFOmZkRuMDE8sMh9mncCBi1+IBH0CpqRF9UfY4nzc21nxxKBRS1ReI/HaRtuqlKMRdKMrB4FdI0TSyqTybtQ/2vx/B8O49MLxpcwF4Qwx3rUo+P22idWvCOUk+qDa/9tedm/4wSIvDNO2NJwKKfhYFf4Jjv2FdjYv96HxRnFGQBl9nvHs6zkzMz5Jnje2Aks5oBVMmUVf/ND9/cdKEKlOEpz5QIvy+i6vupjW2MJ1vmaDV5EqhrlPTkkRqieqKlKuSs3oLm4/zVt/J4jltNefavTt/2zSy+4WwkKtknaZPnMgrUDAaABCXSSFbJdS4/UtfXTWNJHGGX3k4tSer32yrrdKB6BiYF4wyaGHJlMd7bhVjkvkCsGeN+sR71DzSvz1Rk/Y4b2Gv4zvV7jB4pzdvXJPmgWjMOnrkZ7GQ2xPax7E1b8AvSxbD14BChzTvoC6iZShbgH2OsHSpXSxTISJ3vCeB+kbWrUylo25DkC922JSehujPX+wo5Fpv4KMWyXCjH4F+h6JoTeLCG+qMILIMzPuWRzUSatQM3zUJ/Al+cMdrX75i5u5PwbLW1M7+LXYOSDhnbUCByAW/TzQ1CRxhs6mVP9T1rvlDr+Hf4bnQ1KW1O9DbcIWt2/Ey89UwjZhXn/aZC7pZlkbPiMB5YcYYBfDIsedvaChSmoIlAE9siDgNvVnOGFOZ63sKgsbTsiwM/xCtzc4hmA+U8l9KFhaigMVz05QRwcqAewTEEPqt14lAcym6dEWwq4qZrZpHrK8gcdAX5J/64k0y0czEh0A+j46rYiLEC5fvZEX6A3X1cTewjY4JhTM9ZcEv+VbeX0pw4BWrRAxVdOKL2WuOVDpn2Kdn/OME73oogd8XPV8wzPAiEjIVM9kCZpiGLe2tANb67lbe93EWyvNHlJXKUuh6bGNb2B8PSuFoFLmHkne/baafOPBuXm6+4Pd4lcj4TrxoqC2PwQuUwzHm1kojMrjPFm859FcXIy+oPDDta8x3NVCg/WmG0ovTKNHAhlyaknIPLyh2gJETAO6jOs7YKsQ8sM1IJfhyV78ZptPcPgwSY5ci97El4/5aTov3obMeh43RhJevmgt27WlWf36t1NfO1Zu/geEQhR5NwRoPZEjh1F20Ll/uKt8JxL3SyHccB4J58KxUPvZhvHMOsGmODpW9/lsdwDrGJPktwV55kjaWidhPlevtQqRgBEDSW7dbcBUHVDnyQg6WiMmnpm1OhZPGPpn5qRbtOrINRZPowQ+bSa5tCbYReKTzrvUmaZef5RZHebLiVbH9ZKDFMBvJk6K2M+wajBvLGhKHHx1ixAePqhJzjayHkmRl7Xstkzf7XJjTh0gZ9BTgM26LURBn2lpNYG4nciUcnRADZyfK8ygSp339tfoGtI+GwLjpSwor7YXA9K5Zp2dV2ZQhz8d3AFr3gKqHXZCeC/pW3ZVUFokVkFSFb/OiSs6VWzk0puEo030PHigS2VnDHfkZvN70nmALYf6Dx8OqaWMgnw0URRGXP6U1CgyUu5UIfYic9QaN53mTRe1AHESvhOSA7OfXrrkzIkq9KxgdN3SkqobJIAl8PszVuLW5hPBmuV1fk9BLCWnuwVebxqNXZ/zfREqw9L6oHr1Qa9zQgGZf9v3LKLX/TEEQkFCUkssURzmUGHO2eMXlUuG7rAvtTnrf5Igdty5MeQUWa+r4A6C+FuNUT0olr9AhCVsPC5iButjsknWM4uNrX/b1Jrs79i9BZIrXOoFwSV3UKmyRwBmsVjCJjKM0ZyRUWqbN0e0Rm0oEBO5ur7E87dKtUls622qal3iH2xR8+X0JtocFNNovAmILVvFwTxsOITqs4Mu+X8A06NgQy15NUf216AKR43mLBKXCkm8jPx8rKsCelVvhTZxoOpuRLG1j39lTT7zoCO8VTNzMiO39u5MpIKIkJAwP7iCIYci1N4="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000688 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
