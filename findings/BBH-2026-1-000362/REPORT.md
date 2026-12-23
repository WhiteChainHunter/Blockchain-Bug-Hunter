# [BBH-2026-1-000362] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000362` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `1ab04e657143fc58a7adbcfca952e87d12f127040c73e302b480d6567392a662` |
| **Plaintext Size** | `1373` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000362",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1373,
  "plaintext_sha256": "1ab04e657143fc58a7adbcfca952e87d12f127040c73e302b480d6567392a662",
  "salt_hex": "6a144426ec7d02143fc72bbe2c751df546cdb74f22a840a14b8fbc8691ab0393",
  "nonce_hex": "a95fb76a1fedf120b7e4b337",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000362|2027-06-23T00:00:00Z|1ab04e657143fc58a7adbcfca952e87d12f127040c73e302b480d6567392a662",
  "ciphertext_b64": "1yPA/mbSjSaftgqpFv/QsaPlzFzgehOxZPTO/iRW5zYJjcgBp5imNJZLqGHpfhvgG+NsTTb2/zHlNjCQ/lv6MtoxZxSNnzq80sAgihatumdBmFHgv9XEJGfR+BJ4whQewZVOP8o9Oo7tAoWNhx89JRKFC2YrAWIO4hlAUHGkWbGnOtB3U9rqPEqpoMK6PwyOdJcnLcgypc0pc21bZdl0nL2gFD6JpM5bOzIkojIf7pkjd9Oczkm6Ydgstu+DjasT9XAOPZu2HQuHWaD03xBTB1mvKR2adQ7w2fASu6d7Yj5i5uli3pRr9L286vNGP/n2lnVdZo3AX3IU2kE+e8NKGH4D6zuHwpUZzbBz3Xvx2sMR7RwQI4uQovJvUunc/6qg7TcW9SVmGo5TBkBs2mf77Wk0dXv9vH80HOH+DDjAOP3LLgg/uTSJa/1ztmvRDRtSXcOaLDIgzybPtMXQd7k4jDGfoh6sjjnxBkU6EgQqxqJNoif0MC6wBE3PWnDotkj225aJOe3uZisGrtA7aWihez0eeqXm2EJLk2++oeMs3z2XxquZNlvJrZ76JQ1fl+r92+SIxdT2PS39RPKgubsG99PmBwpTFt/+Aq5y9kOx5McYbUmJ+/IIX52Xs8K515cViXSDKnUSjFaA+FLEnbYVZ+VsUCroHVrKuXVliDqURdb9gTOP5XOtee5l0nNPxgDVaWj75XuJcPuoG58+A4byWQWeBGc4ZiGbR2uC5TD0YiN9qaHJvV/5nCs2Da7FDn2VGrmgUkJFkH2DetqJBIMxtirisDSnFN2PApvj4w3jJuhH9Eg7d+0V0nyZCzhZYUBeqSas79gQDs1TSeo3ZUG5P22AqgR59dG3QJ1tYfuwT+6WMUHdbJgmW2QJzF9BJ2iyJnyorLmiZFMzewf/CbPl1cMy4603yxHc0WtZ13r254c6VRGZmUlAOESPRRcEzrGsKNi9pleK/lf1j+Q5kb1UuSCSBvtMCkG9PDvCIol+msu1DrmNK6JUxlvawQPP/x8TbsSuGdvdTS9Ep+CssUcFHFMKHuvJY47ZZbHD5jBVmqrrjGzBdhmBDxlX9AL3Rj9fpRV4JvBRMoOTQsHR3W9Gr+09g0mjneYxIlbMoegJa73NvE4uVxi0uE53PhTDYsBYCpdmZwH1Xtl/lelw7Fc7vHpVP4QwCpFyeYrtJDOVhrNw0QZvc+Oe46p0z+qkYqno7EJxNEeUt9OVLXWoSywJRqg3f3fyPcUDiRS+x7oYLd0EZayihEZBwUn1BMtp/q7ABuTAWSANGCmHOkDZgsmDWp02Y+nbiIKx7qQtsEq4KMY/P66j+UAHNFd+jIyviUL2p2NE3MLR7sucz8QitsEws4Lptz3Y+n25b1ekhUQgW8D+2vS+3Wn+7pCrSKw3VPX111uOSysLqTqvwU+7YrM5T+qdiye85pCUZbCvBGSfqyeawtP2wphnBnzJc1gJEkf5DG/myDjGGAbMYcQJX3LpTHSaBEMSDmQ/A6dyjwR3w5MnS/fW3Tfm1bAz552QAlKh9RBuXfN6g8OPGiR0eJ4VhIuoA22GkQhHAkhnxl7FowepmqijXt0T6p9nXsvTuXLy12wdiQBeS1dX9rCt0Wgy8vHshP8VGbrI/nSmQIWvzi+xomx0fcu54HEKAOa5oxopSFElO9sC9fRjwEsXMgdoVlkaCiU7M3QdWZpyA9jxdX3VkiK+qnIGCTh9do8gjYC71ZR7i1PXyVL4bBZfwzE3jbhoNVqAKNAODcopnbXGMzq0dC5DoXcSJvlByqHzQ7rSE+1OPaK2SOQxljrmkRj95NYD5OP7P8g4kewNtgSUgSHcpov045qLjr/A48Hy"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000362 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
