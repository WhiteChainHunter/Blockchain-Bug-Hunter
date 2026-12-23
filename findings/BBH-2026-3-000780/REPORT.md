# [BBH-2026-3-000780] S3 Low — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000780` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `53e5167374f7cd885b524d603f54933f283c42a4ed77cdae682ffb9820929b24` |
| **Plaintext Size** | `1160` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000780",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1160,
  "plaintext_sha256": "53e5167374f7cd885b524d603f54933f283c42a4ed77cdae682ffb9820929b24",
  "salt_hex": "eb9c7e3099324da6fc3baacb0800fae6c64894b8f94223e5bacf5e77d7e20e77",
  "nonce_hex": "a5fd50fe7c875725ae52d0b5",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000780|2027-01-07T00:00:00Z|53e5167374f7cd885b524d603f54933f283c42a4ed77cdae682ffb9820929b24",
  "ciphertext_b64": "SPinan+YkIAm3nnTM6Ir/IKHeXe3n31p2QPwkWfTIph/rKWCCa/4xZej1syDPOe2WcvvmY6mk/CYMTtlYj3CKCsm317+4OuuHaOwxvuhahnU8tUZ9DmqOCG7CDFq3yU8DxxhUWl5QMXNqchas8HV4VYHWu7J1jFqAHnnAUBoqyZD+UJP59Rl288P3IbRKK2jVdY4IDqERoynzREsGZEECg9Lvzb2m6J7VK4779D7mfgq0PrRRKXr+ZafegjmgH/xPM7XqAAxePhJjuuHXxcaO+6y/6M0moDx5DHdKkp0zirv4Zj/kibB+xTtLxRUNrx7Gj4gjXy6LBAHc7tFt23aPGnKTZDWCQe3pKDeIHVI2biYL6UTzIQbGVn/GLlS1Yni2pBWJZcw1eFwHthG51GhFx6PcgxzuhUt4+pg9MSxo1H78PHV1+UDdfCxlzT5J19O3kN+AOU/DTwTRaMQ/0xsS9pegJmGhWdG5UV2RcRw7CKu+Htcdib2jUbUV3qiXy6n52POGTMb8Fd4O8R9LaTT52q2H8182fZ3eHZpKbJSZThVcLNyRJyfb3ip+5Ew6DMVqewxzoX8N6iEi/KtePIaV2ZavXC0H75ddNV0azmRYLhllUnABX//OTC+XVCMC3NViGwlmytFwZTf+emFhT69hM835YA/UI4ftGhzVXLVm4NeflRooX34FahefKh6HQDNlkyLgbLuWe7yPw0piJVWPVO3M6LUuaF8lnAQsfY38KwCMN6QNx6zfiDLT7aMBUBLdpY1bizM5qhWm4FKkhVUGz1T3fW2jjFPfdmfDfb7OIZxbgYGNdUX4kSnCLg+YXGgTzARQ1FV8KRBdLVBzFlyERJSJ/S1aLLKEW2ZPM/Q/QR4B8l1GwlAp+ij2iwPNVlgfcEM3ZPbvde7e6cueV0WrJx4EFCCpFvHcAF3zlSg2KQsKK/00MNu24pWetAaf6Hf7g2/v5ue6yGkg9YvxKgJUzxjv9TKFnvdhK2mX/hDB7AFfXj9XyauGENHRlAD+s4Rb68spWhZmgHHkA7+ab+3g8MkhfCY1ybGL2tgYnJPIbQOoWq3YaVchRtbwQE1q+nRR0hiL9eYinL6xB027u9bXdXGRVLbut2cSNhbaqZDAlm7WrQ86XeVrTA0WQvWGDe0y7gszqTdCWH9IFQeAft/P4xwwXxRKr5Kyz8rfa1oWbUbMxQ9fOK+Vry8xgLkcZTcGk/pAMzO9xQotJ7WJ7hIbAHI4GJHsUHJMkweWHFJegn9rqFGYRZLdG+I/UYLC/+25Eub5HFRKqCQRjJO9M6jlwcjMfvQYGq37Ec9dC/LEeZYQQzyyBOIjQNPsvEEoc/bn8722SIfQGdRNiXscO8beA5QQSxbvVxgDNR7lXIVA5SzWtpG2WlxeQ03KOBQ5HSJwb7xQgY6pK0nGudxF1PhomY6bH6rHNFdhZ1Nf8DpKK60E6GYUli3E2ehP+s5aGCxhBhTV86LbvV7ndfXVNKAT8ei8DH2pIjIYEjzVVWXZNGM32P+abPYd1EILSFODNIaBoHaTUU6eH7aHBV+1hJlRCr4JeP0ZZJN"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000780 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
