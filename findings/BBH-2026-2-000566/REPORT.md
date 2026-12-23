# [BBH-2026-2-000566] S2 Medium — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000566` |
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
| **Plaintext Commitment (`SHA-256`)** | `e316119b2311b47c4590b52fc3867d53c3028229fdcebe05e7015e77339e4f13` |
| **Plaintext Size** | `1414` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000566",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1414,
  "plaintext_sha256": "e316119b2311b47c4590b52fc3867d53c3028229fdcebe05e7015e77339e4f13",
  "salt_hex": "98d335a0b142fac51a077e680a512cdacdf77ec2d794be6d8f01e13a75866f75",
  "nonce_hex": "e04822d0686e941633815136",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000566|2027-06-23T00:00:00Z|e316119b2311b47c4590b52fc3867d53c3028229fdcebe05e7015e77339e4f13",
  "ciphertext_b64": "BI+EgDcBu55BhF8Pd3hM0lh3z0mhn6F6s57w3NHYDTr9PPTg23vQLXsP2j9S7J7pFhLw6xdM95eBRxj90A+4/414+tIJnAbEUHMgdKJbWZZPqxZEKfihxc7UR8wQj1iPDxJlpUaVrgeZ0JW++B3Iuy9TEiYcdi8UsDVRcI2VKSbWb8pGmDndw37roK22ooL9wr7Pype64Cai1ZPvYxFpyDfuNLz0lT8ilcYNN1BCRSbIywTVULBWBhsQrLeuFa43WL1pBevFOaC07BHJiGBFSV1UYjMBOf/qLrntqs/Q61Y7u1hV6y4ju4DTacSChrLDlZim7YLqndgnYJWLnmvhqH0fvPbvWLpA0wyUAL8Gi34z9Fcz8EaGuwPuNk13AMmxnyQrBUuxSZvOmio/XPOGt3jGOeR9dfysdl4F7VVWXicv2l/wfVYsDqMZnpsNmt6ArfcXdf7e4iB2HIJ25oJgb1nZCCxn5uAW9P81Lc7Ud0qe5fIXoYI9HsW8FlFq0KTQWBj5T4kaj17n1wJYu6w/4nplsdGrFkOhzS8w7HAhSl9neu5N1FQgAdywDboO751nqFBZjlYPYUqSYuAmK7JiBj6hQguLwT9rva0OxQEdcWZCYhABn8ONZz7yL9rSe4RDTlWLaCIJkR9wc1YsHcWLXxQ2UlIjNEITFZTZ6j0sC9Q82qUEZZTt2OO3VEsBJ5kL1J8kUJHFRfnF0jGsBAS+u8u2SAE+rXyadYgibVGuWcISny6Vkw8rgA2FlvP2W6dsOWOk9Eehf/y8sVIgvM/jqxyc1p3g2hAW5pIrmjxFmP+1l4B2tg4acAgrulVs3HXFRqok4CW1bh3uF06o1e5cXHcOv0R8z+6ncLTVBoyA4Q4+DzfWXHxnwPIF7iJw7JugT3UlMatC0ZuIoF+aUkgQkHDkL16HRYo2ryc8yMo4z1NsrEeZjzJh4QuhZjUoDQeP5Qj16j0m8UPcx6HpGYq8BDOYftV9H2h4OxuRoUbWWNkYvo0Pc7JeKFocpikt+jFvTTjsaON8hXTT+sF4ktqePN0uNkSQ0zdiT8cb/Ss9T9s2NHjhaFhmodbT2o/UuWvx15ppZCvYS5KmqXpvwzZvaMoqNR0B6QCRUsfwxe3KvMDatdAfCaVnNJVM8ioSdMx6dn4SFP48v0EHCeqUAk3ab4KE0sn04vZj+vqMDotvr8KLiIhN3/rYhp+h31fnVKZA2V7CotbaLwTfha6hclgMvBr2lb7WJ+iTl2zx8BeK8pWX041hl0EMJvOZhtnRpW+hoEsPA9qsNwkpT1DOLCgFjpu3wfAL7hJwfuQRBzdiuOTQXBQjXzizmDZQJKORn9Q4Zf5ky2kdLGpxqZr2ekGrbPhd2wRw3waM+nCnJrh/Kjvh1AhKYt5L3Xzonr1Pj4z1yi4wBxVIVDEf+61tjGbo6G17DjswaG1Mt+iZfsJlSIb/OfywdWVPZJQc+cfbutzqgFHPBKwBxJamRnfivE2iAI7mdCKTJ5Us9j8+2UHq/UTr5ZY93ip5t7HCvxxDC+1xtJtAELeFlAmPK2svQ9gG60h98esFk9NvKaA18JW/Kbfnoid2vMhMH/QGN678S7jq+b8Io/PMnaqQ+JGW+1vFPO/2Ma1XaVZwlo76EjXuf7/RMMHHsLTdft1CYwdcffKvkudbdFWYCJiAgkABnDS18ABjtxZ2ZbozGXQOlk17Iaggry6HUmpPOh23n+VhSMX23r5rUTXDMTXPNV3wstnZ0YubB8DSNhCgxlLU+cUFBxY+PYQduix325Ypb+yBbcO/zAs/+0i8BFIZAL9NKr/9qJ0usrK89KzPwfOmCdYZ0K/geTAnKppoqMR37jYbMb6e4Pbqkj/4XsLpTEeVS0Dmon23uDg4PAGtYwWU4hrbsOUYeCJtgSY="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000566 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```
