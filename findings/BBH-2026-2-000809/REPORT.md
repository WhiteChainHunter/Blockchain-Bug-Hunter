# [BBH-2026-2-000809] S2 Medium — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000809` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [rime-network/rime](https://github.com/rime-network/rime) |
| **Pinned Commit** | `2a8a98fe473353b1772b3ceeb7b7d9b3a1fbadf5` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `RIME-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `9b42fc9c973d055659b6030822d0a0435ed083ace301bb73a2d53f158fdb61a9` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `caf418858d89c49fcb676574daf4f70d6c3180a3a8cdf455387a0f2c200c3832` |
| **Plaintext Size** | `2087` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000809",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2087,
  "plaintext_sha256": "caf418858d89c49fcb676574daf4f70d6c3180a3a8cdf455387a0f2c200c3832",
  "salt_hex": "b72ca8ab45c3e3b43cae349c28ba6147db6c9a7ee03c26d3895f49577fc06ed6",
  "nonce_hex": "170789f3944047412ca4804b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000809|2027-01-07T00:00:00Z|caf418858d89c49fcb676574daf4f70d6c3180a3a8cdf455387a0f2c200c3832",
  "ciphertext_b64": "N8WhZZskDUftI9K+Cph/Svxa1JWGbQN9fnxIiA4+1LNvyRbnF2o+6EtlKkRNmyYLGcKPGr+sIahpDVN8ICiRWcAng0Yo6+hxbNM3nZEbWU8IKPGe4MXgaIC0u5qKSNkf0atmhO6cV6u0sUsv7VSdLQCxzfl8+zc8nQ87Utmt7KUyo9YgMFNmJ4xnnBkWwmwfZLzzFgD74U2+BE9Rtu4TB/THwKER4PsccgMeBN1ep5OdgRJrmBSQFRn4cl+PNyyy1AIqp/AirHBE9lyfgxw08WDWPQei0DkcG4zj5inafC2w3iA/5ef/XChKP3g7XPswqbRRTnIGYwCAT1AmYPk6UcJoECNy8GMTPno/RcDg+nyulJCxCnf5aenf8GuP628SriUpbdIT6ezjfdHa4ajBhTeGaR4nIuoFdbmf0I/TWXdpZvxke6iwextx2bvQTBXtKtr4837YOjIkSjye84lNJK+DDouWeM/RFpZtuFCmr1aUCgFFPObAM+vOU+V5eUYZHqOaQ6nyg06JfcB8ExmUBGu+G0fA8ErR8JDTN7CwPd3s1MABmkkFiqh0fHcoHai/HzKC7QxP7S9WItxuhB2Su4gPQ/14ICbAcEn21qLXP4Gadhwz1Z+gUQ/u7RctFK/OCtKgdfPAAPGilfZcPQWYXS/Cc0PHGjyBSk21ivWZ3SkIsDFNVV2SEyLL3roNfBFiBnnQBvjt/ANbd71e6/5dvem/fAFa7z+FquKRfkNUZSmAspzIoERvij40oS8j5C5JGoOIotRmEBbcAj2St2Ox+84SPQiesXyTImz9FfV7PSg2QA4JipCoQNC6Lx16L7dMR/LJL0MFiC757kou/AqPRtvdr2mMFoUJ5ngXzde1Fnzww4gD0HFD05LX9Cr1LGXldh6jdcOEmMMzoRi0hR5Menuma96pJLIcYeFOxSzoPwrnf/C3C5PInmbwHt7/xU6bhmPzUZHapzBeYGdbIWWoZKu8N8lbI02AWWfcLh5TU5yZiCbofa5lgqPF4L3ajc/Cc/f6GDR09JOq2lSNOv1eOdN/YsdaTmK6VaSsnwJEnd4rlS62Yf/L0e5NHqrGcVSXG7YoQW5340HcmOGjgvRAZWMxnynwjNEz8ZdEBSZh2HdIBViLRi6472MueyEtaVMwECkLNY/HYSKKMAby9RVMweM0+bIGQqVOECGGLP0TuchNa4nJ8xuI5302RrHw1Ef8npU7rfrl7iZRnvPANKU8mhk7CQdPzL9TMaO/fWKMxShSAz5VIlVq0R8jak7TL2v0zVUNaOQNrvXqlvdIwHWWDWn6umUKR9bwdfj2ycveuyHIMsaEj5Bnbes/Ptk+SW73c+UjHkjoONzOYcg7ZzqfVifysaUFexdGEZeqswpnoMJU5ydhTIO86bT+U6CEvQ/v4ew0J3OnBkBOPkLOnQ3qOvIOkiR6FuGoMBMxsBM3MN6Fs5XC+vRqAIm0NlC3BaV1f5JsJQ45MXTPkIPwfSvIf28dhZsVYG+VzKNjG9IBvEM6Ksk2xlc3AN9d3T71Co2XUUNeyMR6uQjUCZYViIUymT/Spo4Gwj1VbuCBnXr+z2JihmekgpdnfLRQUkEURzmJpkGKJqhZMLPlCbauLycAwGLbdqlU8QucW17Rh51u6vB6zeQw6oU3WxRAd0eSWs/eMZAsCIztKxezajtNPo74Vfz5V+Q61QaxV97KwPGsc+r+cpQ7MzhzyNLe83OPzV6U8eevr0p5HigjgTYvZ44Nsr6zVG/DEu2KTKKO8TZvvSYmDJuMlMBuwpvWN0F7hmYZecz6dL+1Z2ZJALa5Z4uPgON4h+VXHWGYDslDOTu3SPoDzfYGEHaVaJxTAG6kGFUtr1vQy657fDUXUhzTye9eHn6ueTV483lodh2vlKDcbn7okV3G/KXmWGIWRroHHlFUza3G8rIlblI80a3KuJ65qgVK0QqX9ZpiSKge3JqQoVaZJfUYySsvWOUCLlgkqj/YgHIPpH0XwBawwyqIihWVD84afZs6poS6dp8BoZiip+dUrWmY8+cePYl04CsepBYtC0Kx29YuaPFtziWrJLIX+JWB55sE+kRUgvN6GTv1PMph93lbqLGn6EmYlGo/k1nl5pY496igsUEtkwhdmkyX+3NATabRAwf41rDBFmWLEMq6Co6XAXJeNf4nYjztfYt65Gm9VcmvcTlXjXg+xl1UUQYie8KFVybJ6WJhsjglZG/CcTXJKOTm5lir3jrbMzRBKFlMb5H+dnuQLJ5irrKlz17RZ0slbH9BgR3tp+SyzUE+aeYs9cWxuvFC341Nlmh8GIpomGlhGi/+Zq1tPg817IuAWoRAQ0zg5OhNAL2IxgdJPlumt+/xUJ094cRUM0ZhUgMWzbzOM42UCobaK1YNT4ciSswyCpa5SWEksAaHWNSg4Sur7o8QHBB/aO/srHkjBcirIIN+I417TAjyLgxgnx9xlURsN7bTogzx827FcyLAzhQkVJ12SikcQoXmcd2yQJEiYePEyHP0V+eo2zh4nfNM9pr0NKr7ANdAnwdfUwBJ3F2Oc8J0yD57/hDpmirdmsAwOoutyPpSvnQjYMODJ4kHMASwYbV5O5mCx6NEB7B/jcNi/lx97Cxrl1GnUWegYn8XwFmbUkveNzzyOzXL1OkO2RyW4ZGYDTxVZRCLkQKjsj+WYAfMPafG9H/F3AxQddzXCMbM6RA5NXhqU52tiKuYopJRgGHRvE2el/8Z8m9rcWP8M9jD7CppeobLV4fBhrxDw3f81YQ9EuUxzo56GFDczyoAJACUi8KRAXF/iqzGCqarkGx4"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000809 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
