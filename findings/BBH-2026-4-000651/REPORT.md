# [BBH-2026-4-000651] S4 Info — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000651` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c774431afaccd2ea3549418644df924d947628c438dbb07f2589f549a4d29e3c` |
| **Plaintext Size** | `1259` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000651",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1259,
  "plaintext_sha256": "c774431afaccd2ea3549418644df924d947628c438dbb07f2589f549a4d29e3c",
  "salt_hex": "41edb672b8df0dc1230cc834c2c188d6d58a2d4fa7bbe14825ed8ee8f63c35f2",
  "nonce_hex": "daaf99ddb0d8a96e7b765007",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000651|2027-06-23T00:00:00Z|c774431afaccd2ea3549418644df924d947628c438dbb07f2589f549a4d29e3c",
  "ciphertext_b64": "Zix3whPfbS3m5qF4SrRReO0CvGvsNU4X3Uj9SEnX/6FK2P7DP4GgpZaCQEzgFUIlp9bhqty2oww8TgijEkg+AZe8oWZWqdozZuBDwPoy43ewjNfPOMTwzXDTJXUCt1264+bN5z0HQ4/jOfcjHyIfnmkbL0g3lAiTFXS3tpIoe3PguwnCdVwlwCu3+zUM9mU0czhyrNc8d8Ib1y5d/tAIqRst1SdNGHwwcAyFfFnjTuCm9O/Nm6BP/9m38TRfXv7PgFyIkwBDHVxrFoRPa+Mp/NIVnurlo6KgzRcesg8YlNpD3ZnR6m/emJ2xWJXWUtHo9yM0e8KVPDk1hxwK2rh8uPa3c85n8kztw76EoumrbKFEwSGhlBM4qvevKqv9QtNHOEsWUQ88aVK3lC9s1Wl9o8kCb5xTQ8LUZ7HmrQU2nwDc9vRE4UM+FJW1hIosXtAIsmf5RU8f9Y+c19JdT4HfK1avOvv91X/vgoOE74EiU2glhjvU/2yFRv87UUNkAHcpX2qPszQJOMkueJmTLD41r6NYH9YE5WnhT1ZZ4xQZld+5yBX7DfUw8er+6Ia1iTfTA1JXc5Sv1lGpbtC9DHoGDIdxYD2RymQwQ5nZ9jl2pe6BJCS76SYoBx/1NtDTA84gGcM2k6TItab0gvWBMNSNMVb2iz/fA3YZ8HOwGjcr2K+0g974ECDZtgv6wPHXqZAa68Pftos3ZTJLKr29OkiHd8pKttxH+Rg76b89cbldKey9LhHl/3hqVEML9hUL4u5zqcqRPYOXUk58qEcFyc0xtRfnct9bkm0DgR1BLyZ+hs4AqYKKWVwbxCBETPBFhKQ5ocZBcRlQErd2eeiNBTVVX7aQqwK5wozD2cubNNSsY8WvmJO1siQWzjUIQyOxNiug+DiiT5GKf6ZFiilPZkvx4mHbAWLamErwyfYE/+HUA9Wyjv5paxLA1EjtUW2ntnKtb9Aeh883YRtzMf37mvfdBtbhQ2wu5Oclu5QNI4lYsgEQt1tL7IvKYYH3ZWBEdoU0QDg4BxHVzzC6dPxoGh4sxRXNlS/DWoOFDbinBl0bTUCi3OenjKH0Xostz8RlJiJ18IqF1M7V+YEcTGmdusB7NlrGPUVwVku6SLEXf50sTnSCNA4LtSkGjTYXg32MjgxxDGzAz5gPMGRMffFEBpfI6Bj2zOxw3fFFX8jHZe3c89LyRgQ5sJAEUuvt1L0MQRx31dqxO3lwniX0pL3u6iI+Wv5wc5XYvML1qILkofo5hTVaf0lvpezjb9uGjrDe8Lkb7fVGqlbx06gBlH96IqBRfyvbwowZaa4hBlmmr6NpBDvYHiuKiQ1Y9i52hRunayO3ca5dGfwGTEPpe4xkEvrXi/roXKBbyqeYbSauxPaCH0lcU0GjEyJn1Zkjxo8Cw/2lcGDkdBg6ppO+WEQIzgk+VU+UxCnjsd8fd4GcMv8t3Tq1jFtwI+N2E7t7Z1wkXdd4+h5d/n1qMpbE7SsWEhaXPtyYaIvQ3PN4oLT0hlcoxHWqIl1aLa0TMgJNDmeKt2jOirpXAz5h6OtIEcP0kmO+TL+rtI9tMEsUm+tySyLBY1H9/qUFEkLxULMCU/xey1EjLmWO1I1bU0FzGqca0AdHx3CueP4/KO+3IzUheNBlAV2cW5+O28vRgoK+iJPZQDs5E6bVGc5aT9lMtIvjYC+bfSrfhXmKQBtYDBsM"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000651 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```
