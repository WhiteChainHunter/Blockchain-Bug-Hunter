# [BBH-2026-3-001001] S3 Low — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001001` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `46b3118074ca6b796c48af98e3e8ee4811c44b3099d0fe738edcc2e7ddca33ac` |
| **Plaintext Size** | `1164` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001001",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1164,
  "plaintext_sha256": "46b3118074ca6b796c48af98e3e8ee4811c44b3099d0fe738edcc2e7ddca33ac",
  "salt_hex": "62e51683208668d5ce5e05451a8a19d6d2fd6d479f42cda742fed7e2d5e59569",
  "nonce_hex": "64208322133f12ea7d202698",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001001|2027-01-24T00:00:00Z|46b3118074ca6b796c48af98e3e8ee4811c44b3099d0fe738edcc2e7ddca33ac",
  "ciphertext_b64": "brkLT7678sX+qPdZCKauxs/u8eHuYVLUpnUtCaejHjVhXEJh0i+OkT0giwmnxeIMtIWdCQUDSod9cfNAxAU/3UAoUsCJPevyoDEvx6+PSlFHdcbGt11MVxocGSDa8jR2kYCYUZb+VZRcwMMGNq7/0ymTDUOuq70o960E5yP/fxRvtRiYRbJ7lKXeNyZN9YkUJROvBTH6RrE6o7ras3natynswM31fjHdrmDrU/xsLsSl/Lk3h8yMUOtTF/Fb3stW8Zc9E4DNA/K+eOYaLWhlQFkl3BKegBOxS+fSGMjNqwwRipgOVgcXRLGy+hDuvQuu0aH411XFyzvxrlYC5WbB1Tdb0bZc7/v7wdcrmTIXvl+1oooTHt1JThZItLo3REoN9lyHcif2vmA+4X4aXaSo17gBnrJ0bhLjEUFHrr3qTZzRfPurl+nV9+s+l07806ZetAbkfTav7gy19f4ptJ0wEumGXnAGInA5WejfSOz+oV4KlbE4qPizLG8yRcbkRmdo0zAU/T3NUdL85v2QHahFflxai6kM87PxNixHA6gUA4stDpH8jFYLJvC9mT6kyqb86W35nbcKRFZBQnfi6UAE5BsRltEn6zCBGrpQ2As6VPhbOiJ2hll4FUE2sVBsDFx+3LJIwuwT7d+LdpFctNwYuXz7e6xHdjUD8EAQ2O8MqDRkz0r6bkgrQhPsKwmhsWGtImCcFo/U2eJ3BBbRv3GcGQPGHgYhkHOG/8xI0uerfAWQ9zqNZ6PFRFmcwhMSewnSQ2jscynoaBvEjyewy7+AemP9t292qE5Pqhef277J7JVxHFGpvyUlTWxineXu3PflqErXdn7zbSOAOMhKO8uwGFYqL91wb3ACW9jtpwgygGAIV9bqPK/8HY2gJoVGR5vqBz18+yo5JRzlcWOzu5oUWw1x+2/5BD3c6IpMvRHZqR5Pjp6/VdMymKk3kAsGBieh2E4YK+YD7UagN0O5OQ1Tm/dCTCdaQQfVpQiFJAQbtyzIwc9dGdZKHadzVLssUGBsSAPct73oCU07cHC61PpTC96fJ9502KpRktiQon1sHAbwwQCjG3tpndKxDpZwx/J1jbtDLAw/XOxbTm3Suzp+sO3yNgwz8XRPw16CaBMHNR8K0svT4nh6cfwb48kOwsyLf6fq1nBcxNp3wm0IP6Ny4XnNMcmDzlygsnLBSINXWBg1zZKYd6LUtZUiG+ZwmBm8KKTbaX+7zupphst+J+TojQ7I8Q/bnj8IdqdSPTTBqX8thJK/Tp/pe/Pn2DL5YEgdSsfr4YFA1FPZmO6A8BsemefpofIt2QD20h2EvMTy5liIcTwJp/aEi6RNfsLBlJdtKvlAZl9iaf6wfOBQr4gqCmrEF6Ut+Rroi35FJSaCZb16pE6aOZ0VC3eq8zkrQG9IIr9FZIt5ZyKy+DxrIuVLF9DrIQPe8Rve2TBW70HfHdagGBKXkXhmHjAboXeCiO1TUVPPib+rgP8WouyLEx3kQJBicA3lVVv+vZajbMSJZuV8IkCBvXynDMNRw2/xpVnj9HiYPT0XMcNCjRM+zQLaYHJYTAFgLIowQfiVRg=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001001 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
