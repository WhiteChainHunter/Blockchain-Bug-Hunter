# [BBH-2026-2-001000] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001000` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b657c62bc9a461b25bd8b4358eb7d114a4024e6982ec09be194079749ee158ad` |
| **Plaintext Size** | `1325` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001000",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1325,
  "plaintext_sha256": "b657c62bc9a461b25bd8b4358eb7d114a4024e6982ec09be194079749ee158ad",
  "salt_hex": "f4e088fe55667d0950cc1f7edd4fd55a2a0826b6d8d6eb4941a9177a8c841622",
  "nonce_hex": "816020ccadf0822b92521828",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001000|2027-01-24T00:00:00Z|b657c62bc9a461b25bd8b4358eb7d114a4024e6982ec09be194079749ee158ad",
  "ciphertext_b64": "aDmZ/WExMY70Uo4UDFHkBlKYTgfrq05KcDQ72Kf7HANLGCF9w0sIskjWS4CS0AimI2BUdU5Uf7BwKN4u9bMXWbIdUrP25MZfwcS8jgGxq+lZZRz6wTSqOZhAU95WXofgTDRYN0O0d9E8svFyABxtA6LSqupPjrtvr8sUYpanfVrCX91h2QC8vqG+OkQDke7YDsPoM+fwH0UylRaKdNYsn+cdzAdSVb1+g4Ri9sJbQJPmkVi/CAFFeVVU+tBDXjq1jcxhwTUp774sNvvF1YqIDNE2hYe0mGeAwcUpN07a6eLapubpuUr+EgHddbtchxK30PImmyI1hoUabACHi2SlPl4RTfvERTSVk+Okf9Zj0J3nm50/fdx2l/WdadhWPf9XsSSd21Hj+jI7MQIrnBpCyVoLz52YMlmLDt5FarnwDoVamyZXOxBcJWREYL3IKUtdF+VupDkZBdCoHsOwEYat/5XchyB0qEQm+0D79bMGwirx+swmbWJf+1qdNvN1x+QEMo7Dz+KcvRtoRuCRptvUTv4m+8BhY55Z9utPz3D3pWJN+3/m8Ptco8BFByedpCYYfrMr+OwEG0UTzSgKASHjIMGfseGXU97T3BMEmLELCNMQWOS5m5LUYW279yVTI6dO7GvfMZp8K/6/2cV+eeTtVqk8jLGiWEsv6uqyys4V2AQ/DO3yKLNm1PNzy5KwPpVYjjnourTWA1s5VUz8A6GI8cFCfFwcDb3yGa6P0eeSb5ubn9BDgIfzEcO+Uh15ymhCZ2akWAAjy60Cg3qxUzSkPF+ccrQkM/Xywv0gtm5yG4+9nxzKW1AcXzufEUkhB7ff8tkUj2qcAG1ntfAzjhfhFQNHiActQK6F+TTqkpeJt891TyPODht6BgrH6ohZlTvWeSOi6aGq6ouIcJJvC6Aa7BlykQ3yhTyeDdeYoWMJSzD2jGwZU9JOzdbInr9Weak+YjABtvNTxPOr7mg/db4odHCnKZ9zC7JqlYoLey1PzLZOPpVw2ET+7THVviB5vFJUpoBGVVmhrRBxfdiyAm65t+06istuAIKfHftOOTOVvLjL2i1BN87s6mE7kYlAGGPb/xpUhIgWJEA0ShTQaKS1nI24A7WEj/g+tyHAIxeLMBW6w0cQ9jCtmNbfCO9eyi7fjPgdtt8kRHwvsHym0kCmP/6UAES36FA5qDAZUJcnYFGsaht2chI8thqfxVRX+HS0JU+quEw7kTNY3B5Lwvcg8XGuoZ17R1jycbuOJw3NL2c5WXLR3VU0y9nspoKTwuLGXovGP11zRUJhmcJf+zHw87S4zNoyS1DDDP/CLSzFEdgOttWjSdGj/igOslr8ZVyl964qAjC04ckGkNp2+mJLRWsBi1WFNO2Nt1XAwwf33YLmmZx5ng+HjDDwPi/OJ76hBd9G7+yPHue5fEDDJKeJnPqXj+0Q46XWn4cCCg8iaR6XFFCzdpvp7gS6xEQzbRwqJ8ufWi8NQx51v5nkfW4feAS5Fd28v59Iol4T0bFmiFkB55wASOOsyD7HQ53ZbPSDztG2xsjvYmynQKsrUkMlfeyEmUZAnGfAVLSYk5ricqtKDAh5FQM+PkzPM+bHz1ZwC9ulMeHmy4Ab775D1bD7zlQ1OiHZzDJ0L2ru5NbBXgg7GnsoseeqvYIoqP8azerFi11QP0oUertaeSgYz3lv/1Wu/DNh3Xh+Fj9Gn4jFxc+3EEkCz2ptT4V6M1N/DSPzSHWNvV+U9iQMlT7k6hbCb/hTdmbVSJiwqE5vtBhZ3A3/ok9GmfG4/SZTxPep"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001000 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
