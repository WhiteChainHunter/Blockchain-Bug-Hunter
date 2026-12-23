# [BBH-2026-2-000571] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000571` |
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
| **Plaintext Commitment (`SHA-256`)** | `8338b832167afb6aa910915b71c10ba8cd37a4768a2b835b655537507c92e61a` |
| **Plaintext Size** | `1364` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000571",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1364,
  "plaintext_sha256": "8338b832167afb6aa910915b71c10ba8cd37a4768a2b835b655537507c92e61a",
  "salt_hex": "728546431d537114f420ebee85199cc399fd6cce183517d898494f2ff627c7ee",
  "nonce_hex": "e73ce201d0b589c51960e644",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000571|2027-06-23T00:00:00Z|8338b832167afb6aa910915b71c10ba8cd37a4768a2b835b655537507c92e61a",
  "ciphertext_b64": "MbU6wOKrgKv26UnDiJN8uAzh8zh3Podu9qZHLVY1V6pTmK0UP6TYaNmsy9HWOll0mG94c/CpDbjOjwqDdnF8qK4QtxfKj1A8s0T1Wv69qKdSyqxdpLsGOhiC4B9GULrpwIrbdZ4WPhXe0mTFNekrOB2aC20GgRMey1p2nk9MCZgb0zR/x3s4CnAjSNNKtN/UyJgcXDyMh9vG/W+4AFmRGCWVxUW2hmwYOTjMMK+2EDdUswAC8hd1Dm9l5tJr1xURIe+LRMMnPps1XnLzwpdXXwbB4RwmE0zqyzDsj70mcrJM1uTRHINiN+wf9BXBA8Qwm4ClYaepahp7m9c/0bTbWrzFoOntfON24O55IuBQ4+f4QSVDGcrfzImlYaIlVvrwnh+6twE6bMd7kA4GZkK/3WMuTdonflNQhWFIscxk+VwK1MW8jUp1ygNPCBKYii/ovV78XI9g1RYSaT3/COxaS/ka7YKetSEHT4PyqSPun3tjG9MbkWZzReGcT5I7sC7ZL5EwZbQLTuUZBDdOB5gT3z4YKuljhD0qCAHVmr589WmxhI3Mq4zynF78Je51+EYAvgNEmxfZDA8m4Ee5XOC3BjWLq6+PhyoGLYbhUw0BBXzJmF8bXY0tcuvV/J5tRW4OKpC8I9bsuiDlWNUtAetRrOUcI6hYm8ZtlGNkWHPbVO/n3Pq3ucPI4Ihy5/rtWRuimfkVwPdfunrAsiBK4PzAiIZx7ERp4qbCvuFa65P5pY1Cd2ryGy/codPD74lDcDjX3nkykK4QvPT/zv2DJ/7RatsTxWrgNOsgBhyjQyd1CMwVowQSY5ZyQ3FbgnyznoR84JAxatbfAH174+BaOsFBiAY8q5Zl6wlJhIVCdH0KuBvUw2rbbOh373gvWYCmLW4QyFDaIrfpIRvMvkg4iciamevGM32qxqwVX3DzAkErC4rNo0Rons1sJ6bUrGsoLDMLMlmLuYXAeJS8Ok3rwkrlGaDAz77ihD8cTkWkZT5XIqD9osX89jzlDCidrBOkFgSoaMnChpw0bu+8eFTKhCFPaNvLG/EINANPR6S62sx4/LlEhwlYfJ9JhwXXa7XnKe3oOWzaMS9HIsiqrWgWvGArBLoBL6ubE8W5W1nVlQsfbz0jR2vJKbW6JBIK4yhQCGDRH9SSxihOQKLChhRSH4rJgC1ZWG1+WGnDKO3sjUFxmG7xq6zkvxxruz7iWkKlHOvN6O/NNAc4sd+MtmGUBSstH2L+A7w8TR4LwrBy+1sfJ8Tmyj7t272zozfcaaOLDIt7hyxmtzBpYBa71zRiRoPhijUlQ1Qc9DCyUH6/grMwBo3YY8ZP6Ms5/tyHC9USbxhTfUPRTDWZHwLqwBN7UaErEVu2vVK42qNHLaRJAww7ol19dxrH+ZKFTkN+n8Dgy0NCYfn6NKngpB6uS+t6fBfMQMkQXg9TdRNY7/2SbbwCegA8UkXrah5GboGh9U68wXQnNDYxunVhO/9WnzyML/Mj7HgWuYsiQU2koaHCIFKc24C7tWr10/ZgWcDbnhOpXSZfNY7I2wRmujMEXiyoCpxo0O1LIpwdAoKbAjdYjVlb7fZKHVGVBzSxs4lxOSt7iRGTr6XhV2SvN/GJuKX3wph6bL4LpyQ50YCkwDpMtJgOT6KKXw8enYlKJsmCldYlbt3xTfSAArbZRCwna4hmkm91A5Ko9wn+dyILl5tivTNS+gDCIpnTyf98wtDQ9gRRqUoShGQ2G+7VM9vlYYNLSE7gru738QXpiAYU3v0TClicojus//ROQg98Mq0GEGhyFTRHJQlASZnTVDSrSCI7gboXZuDvRnflNKoD45GTWTBVWg9q1wpM"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000571 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
