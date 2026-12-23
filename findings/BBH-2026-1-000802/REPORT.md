# [BBH-2026-1-000802] S1 High — Sealed (`RIME-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `rime-network/rime` (`main`, commit `2a8a98fe47`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000802` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `deebe8ced1b0d4e6d2859c3c325c5f3d9a3e57f0dc8ef6a287b0d08238fd256f` |
| **Plaintext Size** | `2999` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000802",
  "key_id": "RIME-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "280b5c80134f38507cc76b49e1692da9e6a81cb77485ad2b56e99aedc3b5b8e9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2999,
  "plaintext_sha256": "deebe8ced1b0d4e6d2859c3c325c5f3d9a3e57f0dc8ef6a287b0d08238fd256f",
  "salt_hex": "c8c6b215845c3b41885e1253fd47514f9e96b0d25e50c7a1346061b1134769f6",
  "nonce_hex": "b7f4a3716553f26319ff6c0e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000802|2027-01-07T00:00:00Z|deebe8ced1b0d4e6d2859c3c325c5f3d9a3e57f0dc8ef6a287b0d08238fd256f",
  "ciphertext_b64": "sA+HBJ4WGCD8A/qoJOLzeMPVL3/X2UXuCr74FgiAlJxDX43Qrp/plmXOfC/wYGRmGeTYmh0zBcvt8k8/ZEYKIB/NqgLFowurXK7zF2UidYRde1TavGrpufAFjGqloo94Z+aEnxA9YHJW3Q8vUDYsyj5mo0VO6pHFtDbr+EfgxvAiS/9uwAvz3tBWbCsejAl434UJ+Pb975u+sYEutI+pFqr1KgC83MKTnr+3+xaTJ4ljYJZYU3zw6iYhr5izvG1F1wc2Cfk4HT6W6tY4Bf9lHddvYHTBmjbkTO0qBnpxzPdsejfcD3yVQQDWWAYvEr1pWj4ODyYJuK3SsgDYmFRuqSZ2D7YN50JREsleVdHbVDyZ4eKml9DZBRbq8mQdostmQ8KG4Cu5NexTIpiC+faXZR4sr3LJcSOlMkVCnwQ3NTiKTM6XsIoZYKWV4NxJnrJI2JvmYMTmgPL53DAXsbpbB94JCrgQ3Rv3hV72nL15Zlb9PcRC7UyN88e2FTaXnJ2etFTo852UJUGm7S/0dbtDUFJ2bHug6bGM5wKqfxtY4tPgwUGfScDoK3EzNQgK5GF5D/4AEAKppOqiJaGQTuTOds15Q/K0tUC+jU/qqB/ISATBuX6XELBDPL+bo4+9ClW/cSwcVyw0GtvQIZ2hV6MV4o/j1wE+3r8+vgJ/tevq9QcqZiY62iPRrtUxdgwstELzcEvSvas9luMNy2mcDzXZT8y7iC1aC9Sj2wpPE8SaFPmfaHvoDFOd9kucpqVtijoxuV4xvTHp9EivncqkFJSUGZ8CI5mxxujL/bhTgQLIlE6Vbg7th3hUQ/8C1EfilVd/dHp8tXFKANxdeSZs3nPvQhwDLqkBVTgI4nGouVcWNaorglhHhKNH/GR0TUE4O3iY4+X0zx6yBLAvIQQMz3XLTGoKj0OesjjtJ/olg6tIFwEHTRtJaUsOvuFd7SGvzXTnprXHxQj8EkcDQzUVVgebKRYZufaFbI4GrLV8VU7d2oLAXX+QjF5JxMn1zOETZ85FUy3Baj547GxYxtC2fZ4/WbU/7zDJRJwZKrYQrvozX939Mo4+IUynqtQPQjLZDLLaW4+7UEi7qTjR7G5J8AVGfTLzpv16HyaCrijPLR6V3B0pZQ4lc4OOUypYkw6dA3YvE4hurk8OlHxqmm5oHV/Mq+gzsqmRN1z2IGK5hqY0Rm8yRl4S+yaW4PNKp7swoCMMj3f5lkepX5zaMl3ogz+H5waQwCTGCvdsVo1sUqCmBNG62+28nDbTs1XuTIzH9+zw09R07zGQwEIYFP3ZdNc7zihySAiNstwqDeRcUyG58zsRZoGofGG2I4s44lNFYhplTqlQ714kgiJb7vEaZos6Zog0jk3ZT/Dri/lAdU/AKq136U5IkCyNOvy+1J67ws7W7GrbYeT1oV+J7uK5zyCiwrKpfQKBB/xXXR5V818ITWSu/ZJl1xQdCBhC05+3oyYNhhBahTMBH73aEWxOX6xWPXykS8hEmlh4+8YmN2LDdMiuIR1EUkspXduQMuCNMraHIQ7noj3iGtcbtT4iH6ubKW8O+zMy3P5VD6pcS630bmzdDrx++g8XLmyjsKka9jJtj0bflKiLgHg2ahS0uEv5u/y20lhHyn4BK0HRq+ByqqKbQoNyq0Wag5JrCaCq+ofgt9bN0jMJEUsI2LrHcgg4xOBgbYWihcbBvYttY4A6ZGLbFxbmo0tCbNZiYVehTjxwvoHwzcWzo4qDKI/GYQ15b+e8OFJ9hf3UDYPcDy/ca07UZbOd8lhukmzWZidt1AUtRT4fqoqOljSQplsKfog67VrXKvY205DfXmSVj6odNoj1RY/YaShg9qHJFZOp3q8ED6Wqkz3hBdgX9PnWd3RcptzbTOWsUWsI30zm4zCNEGiwUFyxD1+aPSDq13dhpszymF2C2949sER6K5Hw0M65namWbDzLpmcLgRG2eFnhT7jXST24VUAw8J+AYhaeU+a2DfEAdxYpO0FyfuSmNiJeEHwvTKvjtiSQpaR812pnyZZZCJPeRaaWF1ypHYmyhMVVFbsxhu1HlJ1AdzN1PwP0o6tg57hDzI+fpJXwsGzqB5+s/4M/GlP/MzFerejx5muGJHKpWt5K2ST3OTR2lRca3+uIQk48bqXZqptGy/10Ty6Pw9QpJe9fzNLI3eexo8e+jcvplMf+cAsQOUD2B7GHvmELXS7gKe/rbI5KVhzwXXBdpuNR4o63djyXdKvUGB5NiPvNJ27nzhgXVHUZqhZykkNiSxx2p9VY0IbkbKHLf7JbtbH5G4n+q435s3a43Q90QyLIGg1/ZHVJw5L7oaeg6aOk9wljX9KHZJa5xqwHlrjYLbUyXNlGgFZU7N9fVrLrA9FrcBgGP9C40TCKQOqpyZHuC118orqenBy5wUbvaiJK8z18lvwQwkhLYBx6wabLrt0DIJLHPNUcoSy3lxN4Jp/iMkfDg55WbWRBHqv4znYvot5PQHGFHgpTht4U60kpSvsDxie3PMKqr3jDSfVsMGPueFqx4JHCx//fU3kIaox1LH2YXkmUcpO60dGfDHOjiZizzvYcgr1f4vgOJ2qFLxbn0PcVQrFbOMFQ8iSA0tFrb43YvbLZl81ovyIkm3xtbISEvdydXjL9xiGu7k9DJOl9gH4bMgH6iVU1Lbo89VDrm2h5M/k0EFO9RsqKMrTsJjO0A/ZYRjAX9iZGGkluko1yyCQkP/ehU6b7EwpM+DvDlNjgkvducTQbaZm5A6l6mqpjRGAND9mq1IUlORPTfiJA3If2dxtoqLX/HdIIdWlue9jfMeO5Y5bBF1pn+/H3oGh/5O6fViKQ3EGojK4UHteAeJY8CHuTB2EtY+CZlLvvPvIl1Nt1h7WXZ51UlaoPoqz9KQde+x3kaZ/4i5xRR8RMDGYKR8BznefaVfg36KcMoPtsscAgH9LN5WycqnLpW2fgz+gbOoioP9sHiNdlpqQTJsdOVuMSXg4aS5rdItnhAJHnxCxlZa63XI4WQ9qQmoua0aD34ZQNAtB90j5VLUNIN5h9Nl4wTR+AYw8cJtrBPs2E6Qxo5eOMVjbhvSIQBc4vG5SX4RFrkIy8DiMm6iL31B78sJF8OyFw5wW5FMVqkM4v7LAHy4J+kk+o+BIrj/AEC76q9DdN9QLVEnpiFBY0YqJ8IC+oTQpelQjzar2tKptEfGdXx4jvVZxt8BWXD3Gd04wRbPFMPpfWOFUxscmi8aDCnxMb6tVtNGP214pb2P/E9bg1TUr3XvxmYDcFHwRO5I9n0ckQvE6NJ/JDE1w8wpg7lxUH5p8rpNcGOUUZOP2WaCdqLFHoYgQgSMsHXjEi7bujoLjtvIyNEtQ360KM7h7NeKPXUtGPo1Vetwnftj3pzFO14SorEzN++51wJc6PH4Cz0k1tTbdrAxRRK6yS6k9G5syCD907aPqKGA3VuVoKINE6kXpRsTiql148BftA5lFHpvuIGbl43D09xdGb9OI1uio0Zhf0ol8Z/BdQd/r1CagiFszPGznFYLPYzJfAKWBHBu7H0e4jPKIiXHYEyCndMJkY0x9SnwRmThYWmz66qs18stzfXfDeCEKI+ttBH1b1bvnvmnqNXuVdP7EQHgvNycwVs01SUhmHa20kIbKXZdAl3yAUduGiOXMuU5Vlj7VaFhrWuo5zAjLzofNuCflGs7nFxz3Fy+PFRPL+gFBGzVyeBfQygkjbLMqm+y4dzZFPpI2xxVtj1HFaySVB0g8wz7ElcVpSh5kVfI5hHsOySFo3GTWHQMxF8jqap1iLt7QhCG/6vQ9hDbadF0aDvPDQq+fPk1CmY2e9y5VhRHz8kWqZDY3JJOeplNwh3XWWomeVNSP1nEqF7Nzp+vb/lXGpAbIWrfQqi3jH3pA5FHFCwSdYmZmP6r7P3FufuGdnSiYhyJMLCJuqPp5d9la/sjdcgiYD/Qv7A1l3fD2D9G9dg1rWUQOWSpx0uOxGMLdBFcEGkSVr38p+nTkmbqI9otJIxTWKGt81u2MblQSYHuzJ/8oU"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000802 --key-hex <256-hex-char-RIME-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id RIME-2026 --key-hex <256-hex-char-RIME-2026-key> --write
```
