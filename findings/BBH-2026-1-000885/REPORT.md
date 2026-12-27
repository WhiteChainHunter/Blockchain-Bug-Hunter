# [BBH-2026-1-000885] S1 High — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000885` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`8b29a060`](https://github.com/powmachina/powmachina/commit/8b29a0609f750e429fd3f45179e505cdc8af4c5c) · [`v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0d56b1784d54da6cb45c74d08776f0bbaac2874a8968a4de32e3cec77d534bcb` |
| **Plaintext Size** | `4262` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000885",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4262,
  "plaintext_sha256": "0d56b1784d54da6cb45c74d08776f0bbaac2874a8968a4de32e3cec77d534bcb",
  "salt_hex": "84c362c150a9827aa7988ed4a59eb70b65a1225446b45b72409e3a007357fe8e",
  "nonce_hex": "4c7c197be0c419857252b510",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000885|2027-01-07T00:00:00Z|0d56b1784d54da6cb45c74d08776f0bbaac2874a8968a4de32e3cec77d534bcb",
  "ciphertext_b64": "ijGO9LZzaNFhgJOuWtqjfkQFwAmiT2cxzRXm/IqpzoXm61SA/VhAZPgKeq8apEiVsNRpWjIOKcZJaMd4OfX5TJ1jvH/iaoMBvO937vZ7j4PL5ZNVATNI8SoLRyEzVfq3P1Z+hnRlSRMuZdOI49wWYAJhLnQsHlavm8187y2WALo4cGNYEAoLefaYXhgUOcotdeLJUW/H7l0TugZ3qPqffCY4k3EuzDj+nd/PUCUq2E2vDONPqW58ahd+Vtp19pCfwjxrle13P+nY1eXA5wSyvCV73D7QCWZfkClC4sVppoqyiWfKJ783fVi+Y9neyXJgEMjxwVZ31R+NiUB1HzeGX/XxgCH6R1SAdscufcCF26cji27tzMIrAwstmqfzj2SQizB2cdYZjsMIlP7YalcmIDms+pKThm3aPMqIHRJLV3vGIBk57jcDQXINgrL93YS2SSfO5TWNM6cmGm6MFzr/OT/v/B21C1p61TtkRztY/JcJ6fJrlYAF9K9DkHEUV+RWaZ8D/pe5s0d1xaMIaoGk7WbbDFbsKCO1Egd3M3Ber7RDDXu96LxjFqAZ9PlauzjoHXpccnlYQEiYC1N6pSe2dW2L+QvgtWO4C+JoXwgr2MKcARRIAG/B45fUcGnYxd4cqQeqF6jbc2GTxMvglXrqg05WgBd7RAKpfJj7ipHa4HS1xnRpjbdpVigqQBRjsFm6JylnzbDVYv6OpAs/0Ihw4mEC9T2V+137i7zMwBYpCdXm3x6R0UoTrIe54mgDq5DfgcdpoNc8eZRQkn6NggvXz7LOFB5eENokkVaUZSdLIWxPPUI8AfTrti+UHED8ycyLW2QX0UBtJ+WSR9qnfAPEACqZAH3bUT5kw17WYlcFg7NGrqJ08sHBXuM/sW6n1CaGVkhbsXTNqElmfy8dvZov4e4iQ8bD1gk7ZI9tDQy5wYqZl555qc69ebmAoi4RIH/ZRTT2Tea1i5pz8erVkZS2i3jNDeBiHyWi0DAYz3v9NBzZ3aCx8S2YGpqwgTEzvxPz52Ly/yVZIorXj1mPLWnFYzGhUh3IZRY8sZb65ehDf84hkMGnlW6xEcfO1OkDb2/HvPSQfkPaxP7BpHWGwBUvK3Vvyxdpfsq4RFyWabMO+gXc5m565vuBgK2iguAAS/DNR+vDkq9KdZ1C67GCeB4KDNHbL+lzSDkjEOit6cxQuV4Syaxwe9M/RE5Lf0r3ZKgcMBsPz67MdOM298U2C9fn6AygWeinU/IxX7KnE13ZHeOFQpByQArRbGzbcOYWGonc89zojpHEUDzVqIeafrj68iln3WVr2FV14rl4jXU+cKqeuL8gNSDHLPS2gVysJ1WDrdjQubR+DMl8IVCT7IKT94tGFvFv12XcaxVqvHm0TXtMtQHTVYNzKi59L9Y7gt9fKzKvxEfVf5+0PklClLQuTyh8ceuAsTqy7OTuFdd7HUiIBq9+LvsSUM4LQa+QsAvjzjoxdGsRiZNB1XP9cM7XXd68v1rMggunrKUNu2Ytc8dArhBeTrjlozqBB7U0nNP1pgdgx9aUjOGa0VH/oPi70l6jFJSgxmrWsQB0l76HgjMgoXtfk51wMf7yswm931700/CAeRnqlGU+LWqszQfAuXUe+DGS5Ak31wZpg1hTbY3NBBOrP79D4a9shSguwmbkqba2pLoR0ZMVcMdH0s/LNiinI/JP/pn0Qps/bD+beGdxjZN1HsOfp08wEHxl6ZsrZ64rli3rsrYsnoqT5vgVov4XI5b6VvFSKBQiB509dW57hKoixYdC74zB/J0EuDHVAAesMQIThwjxvEUp0qIGMqkLASfPhBRB2F0n3+sz025bWWNiX3jMIb0TK/AFCC445FIVw/k/LBgkml6neWwLuBCV872Q9SWqiTYSg+XJNilXlm2M/sVotRzshGlt8Iz9YZ4yjT7vtWOymHiNy1gUFtz93x5iGBGpdwNxKduIBCevjWI6ilouKD/4NGvW+H9iU2s17JtPEeIOMJGi9Q6zEwdWQn+Pp9jgqKhavTftobP8CA0WpUqEgoKC0+qcX+VwRX9EahYBxtl2BlaZX+WAMeaPprph1qEU9pV8N8yAAS+zBlCllECtacR1qzJvbelcoOXeN0gvGVeX+yglHExoW0WWpSUsKmxCC+8tx0YVR/CZp+/uAQjruugZigyXHLnPH+I4otkNFe3fKq6hz9vpTAUbw13W3By+ZdI7/Ss0+VUVItfGhnK9UG4PSsmE5I0RrIBR5rrSmCvGTi+JVM5AJ3Fv9MV/twWTvY5EFyMa+Zv86uOXyWu1Rdvtu9lywrBwYqoMELL8cG5czqX6EfIRKleT/tE1GmAuAWre+kovasRsnEucb3syh0lucbLUH8CLJKQHzjAackRVc9TV4wK1mG4dhCCKCeq6rRJ/7o2+7ap1vWzbAI9DobBxaIJNClV2IIaHOfaUiVSjOrz0A5YGSKqREN+nlVs+C12SUbruQdoDBloBFBxJIpyQPeObD38WGF2VX2T/OjeusjN+HlLnAKArVZz41BeN7HCLOB/iiLFli/HclfouiFIbncifWe1GvrnENhp7sMFPPFTcDjY/eH23xC3+DGTUTi58yUawgQg0gNSXQYuo/DPgfMAWbQG+rf9CX67gYawZVNQS9tWIHPeJe78lV75ojxO8oAewO2iTZTHP+7E5Gde8E02E6EZYo0yoXiMa1fiAQa/DfR/Rr+iaAVU6Rm55sjs+0iSMYhRo8QttSCMS/i61EW18WwvT2quMZXhU3qpaL/iHA6kIT6OS8yQnC1qS5HgFywymumvjnLjjLedbWN2hYZrJByq2WcdJDXqbIfJK/3Q2rCRW/FN4rTjgYtMFeRjTCBw5NW4F0bMqCzp1vr9EdYbM2mkdGoi0b8tg/ZwHVA+VuNhcfbSa7YG/nig4wa/2x2RUCoYkjaJoj9WaaqUMkXSofRU1SZRDrmIwqDbFuHZLVX0bAQSP3P3XJZ8zu4aUf77ymq+mhMJhilXXnFS5huW/YYCMiqGL15QBZiAVls90d0kmOBSpdVSwOmiKXg7vf72EKvNMSUhyDwR94cr8m9KbZza7BjfV/LMkBarzRuQOpq0GkhgIa0I4cMG0KjXQFWBCGouK2oKlRWEcjRK42tk52r8gXTvSjhTDJ/ozPFTZLbIn/CZ7DWw3hl3blhCapDD2ug9fxAeXCabggQBWDwwVJG+BuKQze9m29Yt0j1gyBkb0sMlXZYDFnBjrSu1KUmsjFbyWKj6oMS2r5xCKwgpDaqOT1jJLA3qNm7zOZqKdBBHV3za/8PZh1pTR2PsidKmjnS3gz0/S1wYumX42lcguHl+vjCcbQ4BPVaiwdhX5Wm3lnF6mjWvT/qKjSFgaA75nv7adGs8xRb2vDIogqlRKEDdNOKzHbGcJkAi5MlfSTSojcEc+VfC0X//OR8dg9NlVOjq20zuH2wR6wFJojRoNdjm5S0X8LN/7LN6yRU1WtJ1sxYQtfAIAZ/hMtnSLbRez9qhUzvWRMzn5i6taFnJtkClQ4+XofELKNFRdZ/8ly7pp2jYDpXLYGgC9VhLl0bxrL1/muVVIhYjyEJtW0IcYcM4PRBvxXrVUsIcgRYKIBw4gE9TVqPRT8dltWDm+JmCIe4LLIILxOdsh8Vq9kLs9G8JTPMZLQVdWrXOBpA/fFgbQLfi3yHRe+bXjUxD3jNU3kWX3DsekXn+XigqyQqib3qdh4GVWtKVbOjNWUlee5q1qsHoWfGVm6Md49/XAiBx8rBqyyC8reiZh3v7G3vuXFY7LVwEKfRKuFBMUyXCH5erkAZxp1ljJBADzZArsR1CdBs4E/WNOCqE1Sm7blkNToo+bw6DjbBsHBqmg+p8rOjoEyKnKtGUuMpj2+j5jBpB9NPkDaqJrJQV9pQCKZLytsWo2Z07ghVtaCAZJQc7m+pETwXgymnZvc0ebimdIZWI60x0zqL1ajixZLIsEp3i4iHYfcSu8JMB8Kobk4Ld8/h4fzI3cxRKwMPiXGfYXjHqBy5wKhYWtJHWULEu847hIRzsUcDSd5NRyA7DJTwCjwLeeqTItdFfJuU3WDFfa8hOGDzyOwZvH9QM5i6Gf+w7OXZRm51JBuVeoBXldNkoBifV+vOYD6NwRUGE2IFbz49y+R0bz0xURB0JVPETFhlSb5Ar8yOR1zcjwOXFygcG4htsnXnWBpQsC3PLSid5WKLzRiBubEcbkD1aliIz17sY1EMvDLW8N+eMff0CCKI07ZsBu01jMCO1fK+p+bdwYaPA1bcPWrgc/0nhQmWyyVbALbFpJ83UETR1e4Y79piNtu5/N9KkkRj7DnfHXeK+dmaukPm7D/Q7SLlepkJM0whs60JhXtHvmj3aLcEVLcy0DYvlWS97PpSSK+ndGQ2kyohK1976d/sZSBPKqRZyWwxxzXwS2Ny5g3kJlVex4kPccWDaMmZQDBMZF7XywGoYVEtXvWgS2nkHyq9MMfUSpfFcogvBtyyX0HTQIAn3hvVpWeT/vOgSUnSEo/R+QD9e67dfFAdNt0q/pjFhpC5Azxyj3nFpjjRRJL+SUpGuaYMWpyAsiH2/zWBHorDOWbCEmoPwkJZnvw818g/tIXfMCUCFM+o+lrR/5qAJSqzO1pBCIkP/KEBYqNluOMVJxwYlBSwWgiqWfzx34sQBV1OEnT1rMGoUxPr7y+P3RITwJFBWfAQvQjClKh95neW496B4RP8Q0Zp800mO0/5AImCJTmwr/q45G7l+46+ZNglht2iDivh9p+mp/g/8dseQJ1eDnBR+Z5dYJYii8dWz1v7PNw+E7OlnLB/04SXG5LyopjZ08ANB4F4IlspG2+rEEKNmLH73DWoonGZfhOMYHPkri2kWK/j+hBuZTTwyZS2V85q8FngmJ4Lj4XY/sphhETpatYfG3ZpOxgBb2gu/u/PjEy115IW8N4DvbGYDwqueLFBrXAs6hHBazzG0+nwNrgwUg3omK7wF0o5ep5EWlNrTUzJy1qu4lIPjoPQzShpxn65dk0ElcLZUrQ30ehFyvJK+g6e42ytBOd9u3c1MdQ7P/ELvqAKGHREWPG18OtaTWPDTlBWo98aTfONBNVExaza/g6qV1SYW/IG3wtAyEG4Fb5AeGey6vYiZ7/H+z9H/uYbwnLamOq8hTo29rGEj958Uc24DOZScOFCmCWDImUiBfcfXCQMJsbxPURP42OPdKAi3WvCKa38eJsBGekmvpnxX940DS47Lp/uzQydepRd8hiVF+336IXDKnofhWnuevOsGiO7Lwow7rJvbW5lkbsRLLH9+LdedTs/Zs/r6ZY+7Z89bivAG+WxlfcEtr7AYj3avlkCWK9c5rzXhnGrTp+My8999jfp0tGjWlo2V/KURkW4Tt1XHkL7kkdWUs47XTrJbaJHazeBfnlKZpziKe/xja+yIYIrizG3hSr7kEycqPIdm071di6Rt1lTxDDNw6YOSKl+RKq6ThIhP8DZKg7hC0/TSwdgR+b0BTtkYso/DX+DfHK2WhPQjW3y1befRq4+0lG127TkhuZs2kqBZgtBrBaMMqbOVp/i/houO+CDNZIcrbF1ixbdPHDUQRvMeQCIcbZaPsdzbCbPka9o+96xG6kL1ZAmyJfwhpiZqemIvEiQR3YiqJ7Ctrjp6cfz1C9PAC5XQHbQCecyBOyXIWiqTnwfNGux71FW8jjovwc3qcoFEATtJ2rjWtL+QE"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000885 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```
