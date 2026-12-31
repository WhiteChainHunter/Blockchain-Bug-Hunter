# [BBH-2026-0-001150] S0 Critical — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001150` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Tarcoin/tarcoin](https://github.com/Tarcoin/tarcoin) |
| **Pinned Commit** | `c37f9eb31053fe260e47ca627040736b97ec17b9` (`master (v2.0.0 TIP-0003)`) |
| **Embargo Window** | 7 days (Sealed `2026-12-31T03:55:09Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `Tarcoin/tarcoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TAR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `449e82d9c818aee90cfb21bbcbc3a6c103dbe415b4e11d0754f9ee99f5824adf` |
| **Plaintext Size** | `3547` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001150",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3547,
  "plaintext_sha256": "449e82d9c818aee90cfb21bbcbc3a6c103dbe415b4e11d0754f9ee99f5824adf",
  "salt_hex": "78e37a1b532c69d2c9d9a643c1a54e4a6c1f99d626de053fb2a92e5d72f3f132",
  "nonce_hex": "3cb1b648a1b569aca443e653",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001150|2027-01-07T00:00:00Z|449e82d9c818aee90cfb21bbcbc3a6c103dbe415b4e11d0754f9ee99f5824adf",
  "ciphertext_b64": "bG57c92FqOKwLFkwGNzz5SaZOP97AssItKuWV+lNoqy9sgqiprK/it/spaypEcLYOH4W4fS/UQoza+6SDhAm2HQxwP1VmZA6mYFruu2jZgGpaQAand69igziHl6Wk9mGSDVsyzN4feYDS83FtNpvIpOakBW8OX1p7k93blaJ0wszjmZwqdY9Xbbx1os6ZU1JZtQ8vFTlm2gSq6rggjUEdbFOeKYAvvNE1avs8kNwRueW7RQYARgQSs2xIR4G9OanP7w6UTpAmSJn+woB9K8Jj1PEJYdQLW5nCoq6TaJIWjMyRCCOWBiYuioQS8re+VVK1VbwWEIAa5U1MMtd+tYbZqRYjtWzHNBoUdulOTZDeK2tFUoMIbmWlGjkSKQDOCF/uuDGK6evWel0hosTB/RapKfBHFOln4OlyVRPydEgBtza3kTz8EdH7tfMj55lnhIXuDvGvNmK5/UYEDWnWvR082dSD9H1OvP4mK6hbBrpwBswbYw10rpAc9iJLh7snq8mIDmIeT3L6bYz7QYk+B99Cc/l0zlm2aSknNtq39IVxW1HavzEUTyYA6kWLAzfMeKWy112Qe2197i06NkSinXDApY2cQTX4UezTJN7Mq16MseAYbfMaqiv2q7XYYpRvyjvNG8Z5tz3iD970rsd3+Eng1HubLSihEL3mZh7hLiQQXs+rXvaZSknyI1oMj7+4b1A1DON6C2O1XTkYB/UJdVJF0bbL4a6ulL4r/4PFEfqBgvIqSqYO38nxrdQXy03v/rsfeu+nccNI7xwYZY0CXN+8vW2/jtwhKUiNIQrLgcgrcnmGnFC52IhXKUOAQVIuBR5M9e2ImgHL20WBMfAFIJiuAvmf8w2tqxek7QmnIJBZhNSRIfUEjtd32qGrfJL/SC6dx4g20XZxJSVz93fd/Ea1AQr7x8xXjQBZV5OVb9jMIzq8k7mIvd+vmrYOpxKYpk0kTj7OcPCFj2P64TL0VAByz/VCptGji7qi05MIzNXsc6UxS2Y93sAaCrHGO0Mlw5GOEZ5zSBgkN1TZquucYZRsKaZXOQcJHLzu9F9K2bgXAKeTGTtHdI2lKs6OoQXN5hiHqAntzaZaxCJLrvn7IenDvzrRCEtyGGObBkrzvaOEV8Z6jBi5SmvUNnJsWz47AzPxJdDDh4ippITG3d/CtFqcmzaHY279nn48EjOp9Glk20Xjyh24pCjnc6c+jYYgFXpj1OHHOno332XhZP8yOha2+JwvjD+cY9jLZvwXyx/C8+6ACNXWWbY51pjgfyp/QHPhUcnshCWRSP+W4osA0mOsOPM3fhb6ueplbUu0XuGNC09CE45zenqcKqFeFkJrx+/PBZGQlDEzknJT0FV/vYYQU3n1cyCpmUDT5W4hhyIy4geFNOZ+XpRlbgdImb1nEukSM7ay/svlYoeyjBEee4Hwf9+Pzy6IUqi+QtDnD3Yx6KFF0adCPGYFymeMDmz2xH9n3E/KqAqXd7rlRA4VYnCpuEna2JaGuRT7ZZhZez3q7eMk4+mO60xV3WqdQB1S0n2zpiUku59zlrQV/vSuGmZ1mlWdFefEE9Sk2VtBiHggMycq4KzJTpVYtU3JXtd6V3DtFM3KyPL99IVVvMihcz5Pd9forwV7aU+h1qvGdyiROCFNLf7hY5NZgYHnjBnMKFhu4boktVgeXLw0qAYOpOPU/nppbBO5d42Qt9SDcx+Xg/iIWn1nD7Jm6GIcSIhhwvbDRbSp1s+1Qi+DJ72z2xUCCmRlSvuR8gHyaKLHuVWnPUwOATEQADGPJR7CGoMTOm6S+iqgUrSsfJWv6yXH2+CLZ3BhPhx25yasjRxu3Vl4g73G45Zz+buBCQIIAWXO31oX5GTW5sK2E7zygsZfvXAnUaKkGNVSoBKkha6rg4RkdQabH/rP9dEy1ddgy8fNYP40t7FmFxJ7CdiEiq98nCyKCWds18nJBKYc+0Aea6qWKQxpNGEi5yHBh86okimjO42huOjTXr5p1gCutwqy+nLBb25sWlJFz3I1UXkKaj30Q0UZg+idpKczNiSLNGKJ62kpldly3XBeX13/eq59pTaFScUOoghs3mKaedJ/TAIE35F9i2kCRG4zCo+h2Ye41tSfzZpmLvhzT2iVljiG4+bEonJb3mgEEAW4CurLWYuS9pJRgv+Q1s5Byx8XLmAp8iu4XGnYn9Nr7NnkHQfuA+NGZ0HZOU86suYVGuj9oebkrJJPUiFCz6KKBwDK6zO6ylpyfIjvu2DWRqZ6lpgIem/uFwy2JfuVMaqSoxzluqA360HyndKPt6t42lFtjlYO6nRO6Xd7Wj+CH2vC6kcFPN6G7TZH0kB/mq2ldmVh0O2b3mYGDte7d3rhlcWO8QJy1sxjQI34Fy/ZmrmnXb/y5QMykR8YZiN9nKN/LVznB+uNwlSydfCDDdbmiJ3RouLpN/egsOCL32zQzSEJ66R9I/+em3Y208JRAJfBlzVS6fi5fjGmzUpwuFuSYh9b865W39FJhxLVoaJd19l2GL7c78bbqENj2yIoiZuBNZ8ToeDts36KXux1Zd2/Lx91me3JwRiPqau1KK0PzUiR/wp4lkOePtUmnCKfx7/a/eZj7nRZWsNPW+xu6qg+Vh2kBuMZNy2qMEyuvOKpBjM9sUN1X9JE6tl5kIvEz/VlOMGqxwvESbzkSJ6LVBC4x5TtIo8XnoIXAYvH+EWaVtapbDwSvQPP46QWaI0pFoeaBQSDLqzW516SBsnmQYs5qBYDjIHXVUdrhL2/V9uSF8OrJAGAQos/HJ+2E1VV+xewBloZEUdqP+/9gTKcQg71bOfxeyCBJEG7qQTOdqBJnCeUoT0Wk51ke4GgKnwoQs9jnDU4DWSJBOZQhE2lS9PsNwTqm6Hq9nhYKC3HxsSjN+z2ebRy5dW+cC72rFDg0dbanhhxZkiaLJLS6nXdwvEWhK0Qg/+IhUhIlCeCSU1dWGK6w8KRXHfxbxPpWS2Nf6H7tiKDT9OSkQGwMhvNzGmvt6I4BSDUPwakTtw0fF6JIhqAWuFHdDUvhCqLQ4YX+qZ1ozgpxj4TnyTEX+6O5eCrc6GmZoTZyJvd6SYh0BJMvsnmq3BmVH88cIGEsHiwo9SPUCfmdQ4K2TtO2W0m1abSyjLHQLsYjF429xjdN+Cg7ZV2sCxeALNYVXyVgy9kCAtK1OEEur7z8CepLAt4Om6J/VOcxfBOm8XeI81h4uQNQ2Sc8dzZxwupdSGnISCKmBMFlPFRDkWUA1xo0RAbl8DjfJay2cIjKZc5/11ZsIDOUOohkdaw0k/IZFLYSe4ien13BhSBTyw+4pR8aMFpHz0IGhAy2fC0s4XdEFkiPJz6IKjcNHpWO6iYaskH6wwlvOQpEP3menXZxQIdyPHrWXUZbKvJxBV7qsmsUftxja0FScZwUQCi5agQNxk13CeB8HZBIronK3J+dFSm6B9vkhjeIK87cdg6/tYRqyxlmtTvqUKC06PBxTCxcQ4nvo+ahTck7yEPp1NXiKlztqar3Gmj7wh9sN6d8NB+6DpzGkA28FAhB/a3eRT4BO76viwAMEzLcttvH0jANDSmvyw578uAHYFVy6H0H2QVZ5czvzdtlF6x/tsWkqv0sXEAnRDX64oDfF+WSfOoMNlv7HI72vMt2A6VZn0CDfdPFKK9sJJ1N2T7vueF4RU/Jvx9fvX7qf7DSaa+jM41YNcAfnk9HbVjFCjzJ7seMhv6mtYtDFNlL2eiQY7fYB08rmB7yMbrA0mZh2CpPjP2tuSdhXrCwwa9sGWi97o6a4zUzLhmjbMPLPW3YwINTzFOeXRJDvosARmBOS7oOfA7dHt3qsDcw1Hv7M0JmCDOLcqgWaA1CedWSP0xCmQH8USJXmTZO3WXHhCVKBjmCV9Z0ciPC0Qcxicarou+cTMceMrTDHYWg/28WYwwpQDWfOnyWDRojBUEEsWrf3hpI9/nzuk3ie3DxdA56yGYa85Nzs7t7pppllY32slWXrRYED9zGpbZdxunZDIXerDR9lswIt1UGXZXIzE2uu0X47HBJ16bDwGDnOKEI3yz2xYrRy0AQZf+xdcO9XyraW9uX89w6JEY9p/ce+bPWF6ltAX9AAaTELUc7UNUXwG0GlNI43FzbxiQhQIgvdBn2kyw+QhEIhFJPy8ylLXZM1gsiwcFA9dlGovt5P8fXjDfy/qmGJhUWmhLpi5TXhNtgeL7xr9WOnnrVN9BQ57JGOQWOfg5rl5ILyc2f4/o9XtdsoT4meVrxZ9jFg4iJjpheAxLRdxsGGEr3t0yTE9XZkbBSerrvshdmIhemB0JLEfQSNZkG2vSrBbBuAhmmIVfj1hrBSPFednsJnb5ZVCnOd87uFzl6kG8eVemDwQqr4SqrZQS+eh6H3XjOb0SfUtH9ZZ0KdWBRApR4M1AelAjVQtZZ6LAgidNXp/tZ+DT+cxPJ3dYOyDMavBtBaPP4hFhjEFDlEQ1nV4Zv8gJ2yOyH345lpAkz4ISpOx/Mr3uGiGpY88xPPB6UhflHXizgjoWUz8zOWEZD7HYMs8bQ27Et6nk1ipWOEQhVxoQSHmQMohg8u5QOwafVXdf7OE4QEyWYKxrYGlslrXQSqIjKNfiw99OmRtgZ8GkS907NQffvx4xm1/uQdgdQ9JhWmhCq1UvqIvpbgf4Ut0Dl0nOLhlR8jsP2EdUFim9pD6VIhTnX9Jr3YMGf2Y1rOobEKcyMEbQKybPyzW6qZMW58M1v3vWbYLEcdOPqRKqYjzSNBAsBLtPBs="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001150 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```
