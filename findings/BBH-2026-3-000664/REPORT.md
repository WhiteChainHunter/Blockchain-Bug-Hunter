# [BBH-2026-3-000664] S3 Low — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000664` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `7501ac8c115da9a62e4b5e9a8bf044976e4657fd88e280ccae7ea505f83031a9` |
| **Plaintext Size** | `1428` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000664",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1428,
  "plaintext_sha256": "7501ac8c115da9a62e4b5e9a8bf044976e4657fd88e280ccae7ea505f83031a9",
  "salt_hex": "9c8f3daebfb4aa3c3927b135a729f0cf25e6dfcc8be6f415de16ed4e633975b6",
  "nonce_hex": "2743fe9f89b5df7ae81e8af6",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000664|2027-06-23T00:00:00Z|7501ac8c115da9a62e4b5e9a8bf044976e4657fd88e280ccae7ea505f83031a9",
  "ciphertext_b64": "EaI9w/oakJHc95U9icCHsXnLhilh487IyzqupFAVzmc0lJ0GvX7FwJdgUZqNzcKHnGRrg2Nu4b44hkHM20JiHhmn93Nx/B6q3lPiBitA3O3Er5XqYXu1cDthIrTCKCsOBUl6j8XHS4ckdmHQ7fR3wX1+d4w9c0UGBZikdDznYk3Y0akkr3jETecuuPQGV6js0zlmYryKT+g6kEb8vG2jNNGrk2AOc2VOy5gF9x1WxSpa6N6w/GNDPVjw/ALv2FgPRQA8ipVbxDzP4Qco2sC7CznEVjPVhmjykCn4tO8tvFjaxWJGJ3/TafqC/pvnlmOwpJKNhvVzQG8tGC1iqzuPznsfqr8/cLpupIb96iNE8swwjjkflaCNfXlGADXeFBMDNZwI73AC1Of7ucpaM6hF60IIZHcMnReptjo9CIY6AnhXngW6B8Knj5MN5FmXtWhTPTYR38gbKkFyvTELp8pTjzmNniXXkftPNMcrSExIK/9rTF/bnnhO3F06ab7cXT/zdIVyUs1rdfmesAtfT3XoqczXSpJtLVH0SXiypgTYah0nAPB0M4X5XzP+kxlkXF8tFeRGu+f3k/7Mpdcn54VKifWzAD9YLIEBuLG2gfxqYk6RJmqk1O7ZJSSMvBPGiN7dfcF6+K4qkDifWt2rAeRVlW3NJZzHxEMfX76RVCDXHVsKEuVd+F8pUXJYv8aKkge6xL0vo8MY5dc23u7QZhySOC4D2YHsOMr41vqzURZ5yoR8gfn1RhGvPrG9ejk3lyJ+S/83T9k4FQwWD51/whC4ycFdnOkjXI+jDB+uBRrzpf4oakP98stkTxLVn0LM34utwxfDTQv/ESuIQupFCMr5sbEfwmyMCYryZ03HobNfSfWYVDo9vqJ7bmH0HYnQJRuZpPsaxQGj4UVKH2QtBPYMfvkXFpKChqKTjcPdWnYR8CEpwqiUMvwjLPpiUovUw36FlXA+kD158tq8jIjgPdHkpbRC3DhyyMCRY33dvhNrys54dU+K4MhUzRgGcxPvNwirq/wEqrHdq3RPpjMGJ1Xu/rOEna/ZoOFZcMifG2FBNSEUGfHgPnpwvJU5gK2wkjtw2AfvlcFeNVyzlkES3/6ECk2Z/xlIXC1fmN1hBw1CeyFgSogxWdKjNkxLMLrpm5iPIHRWIl/4UGX9DA6Ldo+ez1+xdZehQmmxcdd3XZhd1lIn64fQBv27tZh9EiQOO+f6ji4w5M/0wauBnICZSgmHojBLVYtz68ybc4zJf/g4xhbwq8wdQ0fXXHJnUrMFmBhcDJcCu2XMWfd3aHvULTscxNK15C4UF/aYFjoGZUfiZHTaDUjuq5TybVkHXtsBpiOdu9g0CLFzjqjA5ldcMChx3h9Xe+43DyaS1fCgXhHeLeg0eLUVCfswtYLb5lkhq12qqjK5JXbAM9DSBOQOv4HFzHdWMoKf4DsP0hb6VEKeXK4C63l+T4BPnYvo7FVJhMiOO6dwyRtzl0R93E7EvoTioNKVwS8z1s095uVk39ZSE4KzT9RtO5pLixbaATqWYsbvlibkE8ujtsZGN34odqkSHyL0E8LUrzG/g01BG0intW+5VyHAvrmyOOZRmt9jXKuFA9Xb6eTKsAwupihOIEltGMzM+/iPuEj+8L7LxXCowceB01pt5a2ZldUEBrxAiW+DR9hzcuQZIgSYRd1YoxZySsF4H/XzW9QvsgcMbb7ToGWBIjQFozpT4jjmAeeOAN6Rwj6w/lIGipkGE3jcbmg33We4SXg+LV0bZMhJjzl6AeGIqhHippqmYK+9pn1e1eiesZM9h0qXphePQQ2JKNqHrv54IszAjf9lotGoic523XWJ3y8knp5zD5H4Ra5X+kiBr9SHU6EF28cdhTTpfpsg4TuNY6VQFzRESAzc28x6Rau8Ofh09L92hcCSJdJLbD2HlqhyVg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000664 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```
