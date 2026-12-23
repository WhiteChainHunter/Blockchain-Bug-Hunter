# [BBH-2026-2-000374] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000374` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `c75f040d9fdd8304c0196ef53f74d380de15cbeeb82c337aeeddfddaa602177a` |
| **Plaintext Size** | `1356` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000374",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1356,
  "plaintext_sha256": "c75f040d9fdd8304c0196ef53f74d380de15cbeeb82c337aeeddfddaa602177a",
  "salt_hex": "61d1f3e27de72c4e7aa801b7c0744f842c066deb6023db3eb6502f8963392d45",
  "nonce_hex": "9995b1a869c65f8c83710a15",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000374|2027-06-23T00:00:00Z|c75f040d9fdd8304c0196ef53f74d380de15cbeeb82c337aeeddfddaa602177a",
  "ciphertext_b64": "uxLTLKYKI8MKoDUUjnWfHp7yhyes7pwYSbXeLV2zvykai/3gFzdofFbOe2e6sJRl0uchkBQXh4JlFJa15v8f2Kce7hGbGC7zs31D2gdg3dn8T5dx7fOsiEJb5Bqmr4jjAhAxEYhN2Cvn+0cqM1OJrXcGzG8h/yOwh0VZ7Sw94BFhlQOVmLV8pUxEZ1S4Fyr+xdmfzSAd0Jvx4FyaHbOHa0ILzHjuUUzH9GHAdL80GDTz/zHcy/dlQ2NxFhBWQf0WCtg42pvN4wCVl6XXOE/awEhDYl/rfk1AI/fgJq5a9u8PhaHzZC8pmuaUQ92jrImy7sL6UXfp1V05Pvw4d5Jio27fnIMNpfew8VKdCbeRkPpGyoIafNSI/kzbgCL6vCsRSCW4JAThhCraCNRvSnIDDKhpypK5BViVcuoLiyXWyCFb/KXaCnjuodT6k866zD2O1GIMuUTEFK5pXpVbORt3VyelUVqrPB56BC8OAvOuJiI6olMNiiMBymtNT191WEDZ3JFkGiAiF+B0082tQgCBHTOv6sJXKmIjB6Gs+af85b8SeZHwFxn9nqhlkLBHlzki0aW2pJ4erHIGZOh6O5Ez+oVPAERQHciauVSRhipM6cajIbUv9uCJtMCGnIpdaqhCzLXLrDqQnG6pi4wmKegr+0QMmz2ITaUgQKlbZ6vcaDPlzdYNS5DAo9lYg7ZA2s9NS6+s9nT16jH2YGQ/yzFcAR8YJIGiIXE8GTDg/jrE7tj90o9rU1RBcgMMyCq+BOFBguoxrWOi4UvUSOhbXejoUV0OuvtbC9WaLJBCPUPs8GyGdU7S/b2TX3koo7MmwrheTl+N4VSO58dJSA0MiWQk2gp1GC5yTaLUuoaiS9nClaTbOW1pbwmvQsEGTfr2fB4zLII5eNikYgIVHOD+guunfiEcE9OpAVOJCYZ4urK4BTit3/vDgu38EycZCjICBrXTnE839jqMNsz0MvTKbjYhQfiJkafcIeWB2s8kJg4z9ETVcgaLZGegwCdm/S+7bRRlVk7I/7mzTuITWJqv8YmFrgPNoxvnYjGsyyqSrgM7jqmymYt/Jrv3V/6QaLbfiY/7XAAz24b9+ZGcL5HpphLgb/JwW9h9fh0TdMTtBHWvnaMkTfx0TZ8nW288v8wnlAbBnO17+BxsjWD6VfZn+nm1EOTIeNiBGYgqHAZVNHsg1aqo+wA2XK4irD/cxBZYMZ6gCuMjX1cJoDgxyUyOLARTqphMjN9FMZQE59lNsVNIbgo0UEFL8PfCjXaSkRb6hwCgIvd48zxP/ruo0gCEsZYDO6Ju+Q2+UOXe3uzMK0VZyIbK51kvhEQbXaOvEkmV+l8If7fryelpyOiysNDpA1VwfI1mCV4ysPvU7WT7Tf57fDjVN1w/sq/zY9YdDIFAchL9SWT2JjW+MyVUP6R6pmo+YA58V0qoMxpGR7Uw5zLz6/qfA2OVfnGS7ANj9y2Qkgypfvy1YG952aR9FdEYjRkx9IA/nAPB6xfV0H3BfZ3hx8Bud58dpmcLJ3L77+fQl9Mw/7g6Fsl4cCkk8NjQNXdGU61iLWMzcb0XFhC2VP8dJDih9V7/AFIUsomQpTNCMtawQ5JI9uRQq0O9CyqC0EP6DNS7oRGUhOSxTmi+czCFRkBtOFzLKm1zeFTVG3R3xy0LY+vCldq2xQkO36XGOAk8ei35UeKKehLxF9gkw/mWXIHRDkS8/qN4chqGYbNlY1Be/cmoSyYJWsALqtRIn9WsLb1Ue7ZquDi/qSASNjzdqifR//xQGHMVBZFGV0bZh8H5gF85iw9Oo4ONFEf4sYPTb+qq4u1YhW0wmZ4HMw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000374 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
