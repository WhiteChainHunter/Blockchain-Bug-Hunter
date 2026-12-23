# [BBH-2026-2-000519] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000519` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5b58972072c415de31dd102379b5e8dbd398460c4e11ab435557793b5690364a` |
| **Plaintext Size** | `1277` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000519",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1277,
  "plaintext_sha256": "5b58972072c415de31dd102379b5e8dbd398460c4e11ab435557793b5690364a",
  "salt_hex": "8a7424c56927692feaad38f28b32cfddcfdd85e72cfbc79dbcb4b35c39e15b29",
  "nonce_hex": "d3418df6586f7c9c5be171a3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000519|2027-06-23T00:00:00Z|5b58972072c415de31dd102379b5e8dbd398460c4e11ab435557793b5690364a",
  "ciphertext_b64": "SlPftA5W2dx2HDxgOukpe0SdMKZR4Sq6UFV4t9gpYJtzrtkBipDu3SmStwdXCmucRoMkqHkwtul904qLfdhp8sP91yiTmNTXOQrlXNdGzOOii8rIHy/6MGnBGsbW9/Y3R7Ws3trBL8pCiGEgbz8GnXiH1ZGcMkW45ScwUbaqeHeDAjSMLiiEDfpqawxLB4pZG9uc8sFQdZNk5A0JSELP0BJdulHUT8lJ1FFLbGg7AZyZgzjnqXsZ+BC1AWINKeMbnYVT+pCqkxhJU7IpwrAnuXw2e9k5e9fSsWjtHO4r7PZ6duBWrVvbrpCgpglqpAxkUnOTWqMrkIvm08VjPHMXfJDKWT3jqvysXvFUhHkTcVlU1T0MEAOt6WifT4DIV5KPx+SZhYkr/kVUDAeOiWsBdyz5KJ3yemQPUT5UGX8TekG1rZGz/4BnnBWxdmpR71DHynUDHxhsiZF4hkd97DmG6nr1MP0fyH7GhGsPLR1qb2KI0XOR+Ltse7ebOlfrscjJzmSoibDMiDlxOv/hfzkkAhneAddOvnRrDOratM5JSa2L9pyDWmP29fjQf8VoZ5by7aoILDmp1r/wBA2PUt6Xtqq6KpCnEkilV3648lE7gOeIrpJu+zQzvJ8uA5HDsZZei3DeEeox4MNv2YzhnPgcfR4qA9zPE2qQbdau3uIcCkNsYnpC2GzClwkshvFSsMVEY7g4u3khNIzWJqnrGIl0NwM/MLkfIPDOPo+PAnIFDo8aWg3/eq6hjHWN81g1d6K8q7jrsKSoMgP6cM7essLFWq/xM0SWI5/6/dFMewT3GA1jfaaPYl+iw4U1MlHTmvdJvHBqLkQn+wJwG3/cXI0piPh0jNCAHVTF74zhOGZ/Z/F2TgytT9VlQHJkl46fG4b53ERtahoauNLQ29lLlwPgF7QQ4lh8d3O/CqWwV/vgnv9RaXBrR18mjj5ueD5i9OzXrkTDc2DBYtgizAQ0GQNHwVyDeq4fJ50Z8z1A/726AyGvDsMPto5dlExDcy3ScPb1JXbLO26C/PPsiqDDF18Mlf83v2o6/9xNxCSH3NymURFT8ogQkwFOYYLCYiWkgc8Yrqql7LT+YUcg2DuO0Qz9zjDblqny2U6ix6nTlywnLj8WKhRnZiSLx1FndU9OUJA8++SGtPVpv20vxNSPIfTMKazKbegyk7GisKZlYHPxI+3rjMMjZTs0wK5LoWxuDJuOVxEWktx4G5/z+Zr7pm5ti2fhpVaHEinU1NjiTDmYLXQKFeGzW8Zj2wyRk9tXQ5LPgUJyp0Vg7pAQv6L5sfDWq+7ULFBIIcE1zTcBQJ/FRdABQ5ErRNjMGnKDlHwrEhSb7rEYs7UFuimRpn0qnhFx1Fy57DgR+F+BWp9JgcmTb3O/MTeoUAWxok3EVgmLlhmJE3ZOgMXdKruF9kTSa6XmpEz6iLiRyHrfOPX1GIW8C99NAcBFNDRYUiwHfHpo+10vRg69rJdznWxxd2KewgrSRwQtiw38Sn2sc8EhSRi+qtL7Gygb7Y0/pmYmyB56s1VYM2YxpRPWobb7nPMIXWldWRHmeJvq0JY06M6bFL5XDpM+7ZlFlKB8bRrhpUfMlH62baDJK53K++mguyVLSQwbW1akRRsNXe9yUB62nMvDjZUuN2nTOTTGnSctiM2IzM8mRK3TJFQq0WMdBjcCbS8mAPZ9P9+DfmrGHpyDbyJ4XwUup8wbw1nxPQtBhtpK"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000519 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
