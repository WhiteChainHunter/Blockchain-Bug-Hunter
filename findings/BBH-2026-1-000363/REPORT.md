# [BBH-2026-1-000363] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000363` |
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
| **Plaintext Commitment (`SHA-256`)** | `fad4c289081a491959795ca3f313e17130431c604e74e05029ec89047d67e95b` |
| **Plaintext Size** | `1433` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000363",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1433,
  "plaintext_sha256": "fad4c289081a491959795ca3f313e17130431c604e74e05029ec89047d67e95b",
  "salt_hex": "cf43ea7c26ef2248fe43a6a3e4b47d51251ecc3406eb6d65c67ba56b88d07440",
  "nonce_hex": "599531100a56cc24f52ef2d2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000363|2027-06-23T00:00:00Z|fad4c289081a491959795ca3f313e17130431c604e74e05029ec89047d67e95b",
  "ciphertext_b64": "0V8Zp2f3MpXNguhjeCby+HeryA6o9S/vkRPzUvuQPbYWSHztr3Ywzr+WMrJdCS1SCkKLalsh2FaPSxzYWOS1l77JlQWoBkxyAKtjzl8KUNWs7K3EqZPfPBbNtCb/XHB0BABv4PwonBMqQ2GqNhTLd+TWCOKfaXLEjxdebt2d3iZq+HDtgtdXzTwC4wtq6DHj6pTj2yWPIYgabXbuUr1Ff7qQw6cIiO1P3G0ueaKfMjgiupLyM3RUAl1vm0nZXT0Htgv6Egl2g5ddD7UhiSbKTC+fDJWOrXsEFN1NfN0+GTKKrDkj8aw10smVyhUV62r5FmUbZN9uVw0syd16hyriXgJo85GTBJgw+1KEE7gRDFEfVbOzuEQth7wRX4Aqp3bIUS/MDf4lGrl6r0psWMD3XBbNXp1jfnjpQSVCOD1Wg1FigHGL14XxuOcoFgREAdFWHNCcZrqSny+sDjGap6AoD6ilJ8NDREPNq530WLLt3MNTIt+nClcTKeLAMGVmmM6WBgAGv5XlTxhLJ02AyEoa3qSnNtl7zYi/eo6oJ2kRsnyRqy0MeaYe43GgbEsouUZmul4MAAvUvHmd+VoKAm20g1XiD01Kyb5UCS/8m0pc7O9YnoWyQncPjbTJZ51UGR2tv8R9B4q8Xkm5kWltvO3LU75Yzv6rStUd/KnpKuqOV/0vwMu2HyUH6GpJf39HTnKyHO2GJN9Qi3SefJRr1mQGl4NWsz+t5huKBo6QsxNqJRhAWO7erKFRdFPaLGMmbVYHZHZl/2FHRgMMHrfohNw6EiSVNshvXRGiwWsQPGQrcBlM9BAd8uaD8VXa+S87FE5xK149VYCFJom8rsY8T6p1f7nh/ZHlft+wPgdVFu3zUyXRfNp0pWD8TgPSExPIMYHTQRZS3lijzrInEbMFCtob0QMfYlwELpQ6Yq89d25YTpQwFHO/f1BwuFRlFMBlS2kmsf9sB5hN4iPrGVSPNo/f3U5TeOd1D69cYrS22mLEoYNEqhzIlSy7GsOoEPP90NiEEU7WzXHtaLkmp0t3RZamB3JLtLonbsyIYSlFMu5FSQdeApCAQPkRMOhUHp96M16HQyHnb3PZjwHIZmfPsqCI5bsD33J9Y7+t9uXrzsG0POuhmQI9g4X8qf9jBA3WVQ2nui7TguUYSApPNu9y20Msgq+3qoaDmDUnnZBnBnh8BcreFHKqgjbJbrrJd39yQmh4rcsEJhfrlBoxceIWgayKxc+HOeyxXgBzTf0RmA+SVPiw6w3FMAwaOtLN3jeY05Jsnu7fWGhrtxJ0m+G5TyOXoWn4JKFmkO7Q7DvUUHTCWla5o4uGY3twagGlw28+f8RPqmyhBR15bnnpfbr6pB0Tg1FgUvRxevntFNpaSe0E7qV5HvZ+9kUrhNj/g2j7QlcapHhg2lhCBDRHpL/9XCf5chzu5ObmTo1L8gpt2EHnVKyMBFSykAtDdZN8c53nhfnJvEHQn++3ZkbdtsZGcZrunYeGTUHbLyh21ODt0GtDajKyp8zGxVQNvPcC1NC9K+xNfxa+noZU7og2YAF7GYJpLl5HzokAwX/WBA06e7id11jMnqIkTMtK9nWEXBHK0ZBvvW7MW7AWhQvzHyxCftuTRQi0oqWjJP5wumJuE/inIpHwVWoQvqa1IRLDoieje9wh/xOod94KXBMS0gfBlXAe2P5jatUJkWIrDAKLPQwuP7YR1UFIOsgsqsNtOIfuKa2W1KVsytRApcnjFY2F+N56E20QdCRTt/W7qSZqwRuJmTMpREjFd82N5x5ret5tJ923OV4QdivyoZEqTUkcDLR3rVnNvLBuwhsAYg6uMePcUI3Bm6vxdjAa0BsUt/8g+RVkkcdo0AD31EdeiOpYv8sHncp0xVyBcuBwe7k7S6UqaUNJomZSKoDrqGKQ6DYgkJ+jqW9uygBeiXsb"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000363 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
