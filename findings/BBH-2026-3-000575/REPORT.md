# [BBH-2026-3-000575] S3 Low — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000575` |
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
| **Plaintext Commitment (`SHA-256`)** | `303c92bf08c32eafa62b0254114a4da8359561cacc64ab6d0da9a73050b95471` |
| **Plaintext Size** | `1232` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000575",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1232,
  "plaintext_sha256": "303c92bf08c32eafa62b0254114a4da8359561cacc64ab6d0da9a73050b95471",
  "salt_hex": "f2929e09c7e04f9aa1b0ca229e7f67b41d4d068da331fbce41f37f86595f6183",
  "nonce_hex": "e819afde962f69df55f99cec",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000575|2027-06-23T00:00:00Z|303c92bf08c32eafa62b0254114a4da8359561cacc64ab6d0da9a73050b95471",
  "ciphertext_b64": "WyrZkN2HN92l8H6ducxWfxOsWZCXEc8ZA67PQ6IM2OYA4UMSoxQF4j03LbNXgsEcS+/uQ1iUuaZoLsW085LvrMsTKxjVVpIVnvH7/l3pt7nIlTjkMPQoT+mC9xBJycsbLjbFpSUTOVBF3qAIV308ZahW/l0Y51v2A1uEABftRJ4JR2Xs73SyEf2FutE2E1bI8/No77UfxMy5yBSp6ocrEjAERR4HEPCrEwcqD3Stk9ndKF11fl+nVvQGslP8G1h7dEOxTY5ut0c3gvcLloEV0gJyD411j7hqUYLsbTdX80SdfuaeyD76SOzCFHauGQGFzotM2uUNpEntOjSjh3DlcAQa+pWtCm5i1kk5rCUBV3N8ZvJx0R4DJVHFFg5ir8yR6ZmLrwF0zF2eA1cydlefRMr3J+p6OQ5u9ZGKLYhwB1H8DSQ8VIC2PxbdwE4JCKgyBl4FeSimdyc2wNgjICOFjnXT2MeqRqb9vE2HBtqfRAF3+jdxQJS56tDqFb5XzQYVu5JmKb0aZjnoQXHGaSg8sgZUr3BfdUR1tgqeziMcF/hIDrNQWl4wulpz2KRQ54G6pndvsSOP7VVZebTXY18KBXzZ2V47ny8jl2syVzYoHb9XoortMGREvGFIhiFvcEf8r0ovKzb2oRAkyctPkHnPNEL7/kXc5FA7of2q+O4JMDbNtw5bk+ZEIYLL3U9opNKbVDX6GkDlaxiv2FWrx4aBr+pmiJ2/jYNUNmZB6Ep2QsE605VjWbI4gMYjHean3AUeCHKdQ762rw8JE0g6ztdD/0qBUEjifr2YZX2bSxNPNfjc5Psq36TsUNetf1KnyGjwZ/aoyz9e7Z6oAzhJfmLg/DvXpvOAvpjaibk8jYt09hv0fDDX/EBPC8bsD5H9yW3eE7ri6IuA+0wdjrhZjD4t8I7FEm0wqXnepJrdFg7WG7+JdVRPVaRoukXBw73NDBASZg8zh0Ar1dP/b5dRVQM87bnqO39s4oY7mdcv1OqHjEfn97svbuE2eLcc7vmMupGnMeC78npFj+1PeeKedushFXDucC3EmPCzpWTZIi7GQqn08iJi58c8wmPjFaRVu3oLXn64pY3NQU6ib/O0140ThOwGhe78Wv+edTEFxDRbLOY61O4Cm1C1gvhky9gCZ4kMbCfZ3Yc3CXvgrH14wL21iM4p8zTbnaHBMnyQlFR1RcbcF+7bCAT5YVQ4ZcpeuseXIT35igw4Q8LTF8QkRa/N4oSgL9MgB0ZhYvU3Jc6SjGDOl0NG1Bs6tZQ0EHNy30xkCzjHbbw/BuUgdwvx9Z7K6dVE7gAApfTeRFHDU0m13NKqHliGLB7bZdKnU8iCyCkATY8S3qgJMhDy4Z9v+Ngcft65rYkdAcA/t1v2ZAGy7EfOtVKGgDPMbfflsM5ru+0N6BmNNdMgWzoLGFy5tVkUorvOIkMGIB7EvGnTYnoomC2j4k+gSG2ZOO+DhKCLPDodzApsZF2X9jvz/8MWwb5m40XtpzE2guF5PW7N7NH/kzWoeaZmgrPR5nOoNafBmwd/bXbfX0rVUH+Tty2o0HzhnEfdbVZ94frPkPTMPWazTjrHEum1i+eCMrFDUra0BjnLNyiYqagY/3ZOR0VikPZvY8k6wEkl4MphOZ48KYaB0y6uI9RISXC6ll8YKcKtKvEB"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000575 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
