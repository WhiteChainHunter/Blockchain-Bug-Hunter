# [BBH-2026-1-000957] S1 High — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000957` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) |
| **Pinned Commit** | `089f4030e11bc1b44fa3f09066f49ced2d7828df` (`public/v1.2.7rc1`) |
| **Embargo Window** | 15 days (Sealed `2026-12-24T03:39:51Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | Coordinated private disclosure (channel request pending) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b5efe9c3aa6c8f4f3a474b5d4c4d0199e17035aa2a8a2040116177fb92971ba7` |
| **Plaintext Size** | `3147` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000957",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3147,
  "plaintext_sha256": "b5efe9c3aa6c8f4f3a474b5d4c4d0199e17035aa2a8a2040116177fb92971ba7",
  "salt_hex": "605ad85535cd8de076fa1719b47256c4bb8eab6e1dac1beee21c9a8c8663d931",
  "nonce_hex": "e882eeea39c73542899db818",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000957|2027-01-08T00:00:00Z|b5efe9c3aa6c8f4f3a474b5d4c4d0199e17035aa2a8a2040116177fb92971ba7",
  "ciphertext_b64": "rY3uX1LqvCze7+Vb88oFIU4vhqnoZ3amKtT+i7+wDI888fMl+aIf2cd+iZueV1e8tRG3INGYVO6G1oAoGf7aB7InmXsFCobp4aOD2Xe2fRF28CkMFGRPE1zRfiF1Q3mJjy1Og0+hXrtC5lgMiMvDRFZpcY9A9CrFs1Ho4EK2Oe8c1TNvmpcav3D8lIBFQS5MK+IaDldpJvk6zjvfhZqLC7A7X1xsMFaQmlAbgkVvsLsT4HXFwi86wDNothFaKde+Ptnnh658SDBV29MzEmuNKDmNPwnTz6qjSkak/HGFFhHsG6PAqFTHUIwFWiEDKSFZHK7VHjzbeAii4k99GYzCdPZte27EKtmrQaFh2WtgtiXPGTjZO1f66LPMCR6aoEa0LAg0xAqJHD8jnFMDoI7SX5VZfH6SHb+TmVnTlxz/744h0rf3KfZMVMgsWAfObSNCScUtHhF3tKMpldpv6cu1AK45djgxcklzMDrbd4k8SDd2ThEPc2FBW9Iq7QP3ryq8T2LvdUf9EOttLR9QtHraSmdjp2q7OXBZuBSsI85QG5dnU7NSETOVESJcNdlLKC303c6zuEGpqeu35CYOXi9k7IRFmlmHPqO3IZTc/M3g4PaAH/2U7ppCr80o00a0JPUjLrCNpCung/yflfCJ3PVB8sYSn8O/8sUcvyG7xNDUjrykeYVIaxwj9RJjrlRc2hxqeyTGKj0iTcSh1JR8GVkgnUGBAoYEl4H2IbYavmOvBv5t2pKHRBC+S9alxm/pz0z1c5ixuZjhkHLbW2Brkm4W1ru7qg600QP3pJKE2Tym7PPfDvUkmlV3Ifjrf4aqY6cueacLMH/QmSD5cBdvKlqOnXHHYnnwR2NLu3pDCKbP4TBq0Os9g3G8W/0E8ATE61OCs190CUhdRSj44O3IaaGkzR9Iuy/C4GTeXdEeaSnpSkspXpapZ3Ul2sSptXfm/vJfIAU9Uvc0p2DzcWUmuWFLiR2Jt+ob60wHdrPlL84FcVOJcO3vzi9CkBvtiOUbUXrPzmYooDgcLfyaLFG95/cTxdHv5e55spdjg/Pns7WsRQQQ6IiRwb/UVQz3UHJ4ECGN8KHI2phWJaMUgsH8etPjNzuKmHFClLAm+MqfJSgEAoDqyGTrTgoppKo22BPg6+umhBJ0ehBQs4LHJyLYAKK0I0p8UKUbBNjHvdEV0qYfe1M07YIMIel9fakY9447xHVk/F9ZZLNp1OGpNLCQQqL40WrjzYYNbe4+HJ4vt0mOXG7cxn6ThEBPFXwGOI7UF6XiofE4VwDvAUwialtZa/xcQGjJRJ8tt1P/4Qx3gJE0kDLQO+f8wtYFyXpcdvQed37ICk9gKna2Gld3JQ3xGKLLnEmv3n5JUxowKt+BjmKTbiIPv2rUEPmSIXslyYgrwVBg7TiHDwifUdws1Ba7cezJsMQ9XoFvHijXSuNjzxcp6qWV55T7Cz4NYrDURn99ULBH8NwW5zKUgDhjWam/eOSZ1yQShSIVZBVxypTm8fG59hu6m+dkhqrPcKMliLvjRTqCRbl2TVEbavObTMIjOwZWE8VEXpo/q1A9FSZ8zrGUPy5UYpOgM1scUnn9OPV3qFr1xOrfI0f82PVJVanIJT9puLuvNQM28Q0eTtZ1fo2XG35sm8qUBl0paC2vX5tiH0FUro++h6Ooot+Lw2y7+1wwsUq9Qc5/8r0UD8gqqtqtdNtnQlF70Zo9HB5E2NjqKhr7KkAm+k6ig5p2qDHXpIlJJpfSShVdDyC+8dR22zBS5d9HpV3NeSTp0ScnViERyicenwv7XfnxZNmta5fCYonJl6SzY9W6cQNSiM6StKSSHvqEdtXZ/d+qB0GCF3RRlO760TEuyaR5qr1e8DHLFCUjQnJ4U6wEt7Q1QbWp9uf6H+pN+D5wRcfTJzI1RGNmaJ4s/n1RV1XvOEonNfTd8ZZQz+O7t7qAw6S5di6gM5Sh4mDBTT8B5Olw6A6C/7Bv8NoZR0/k0LX3/uT5PCuWr/yetU+51EvtRQ+B/jJjZTllI1mIIcJRp+F0xSuuT2szZMmDm21eKl2T++IB6Vnv0GRdO1nBXC/t+uHxRNlzAsaPOJJigxl858vp0TnGdwDgT6RrN/xmTmKp0TwxS21qRrH0LR4Ye3KbXg955eLWFihgSqAqqqYtS5dIKHb0crYddki+oLPCNw+p9dTCXe0mMG1jIvwjeye7Kc+y38Pw76DpYjLJ2sZWNYB9CQtxKi+G0qSefZsFGv/5QIdwme9wtJnRo9P0lnl16jDTRX+OZ2jcKk+XLOSzDDffLAEiLtxmYdmYeF7iEfMBY7G4iWM/IQurQ7I4e9/ajVegOfBtu7CthIUQjxOwSs/uglf5Ru6TXe2gNbRd+0cDfzmMFXHuUrUjFDtf8wEPoR84EzMs7z02zBdGR7iKBnLj0ccbeJWMeJVs9SrLf8dvoNRK0HrHmnd5Rq1I7BWFJHOgWUsh7VoSB+jAUYT2Awt4xY5RXi9AFnMOO7oTxpdd2wei+s+yu6W4L39Ha2xBe3q05ztTmtqSsO83bcqpi5gzGE6nnEQ8lEuVGSRzw5Ae0CtwdEBcS+bG6oQ0VbrGUeMQohlCQWbFwP5m/aiGxwUfQM/8AiOyQid7GIrclj0trnQGnhZLNizQbHm5pIfj6pwgQdAxEtm1vNm/esbsCk9w0uBgHkD/QWt61S0Ph1wYfEWymvccOajv4/vcfUc0RAQFrNp42nqYfNHY44PJNyJQwnt0jbIDTqPEjkqBhjdCqZD/E4a9JkEJ/U8KspxYQfkSH+7bwPkidV64XQ37h3K+5SIqsG6FvGmREJ3kcvHDDlZQP76oBYJ8KEyoLMmlN69clQ4HW9f/vn2BkeUPJ/pGiC/ShjG/vLNtBMJqcq3CTdEDgzPYlyalPYOuUyOc3nDRVqCiRANc4QblvqoNcixoasbh3V1xqb0yf3Dc2UMY/Egn6CdkDxUkKqNQ3V1b4NOeHmNAJe2ddVZleoQLOsFCmA5z6dwMhh8+th38CFW+Aja0jQNpJIJyrDnGNsbnRvbIoRY5cd7o0xq8AJBZRCofqgIJoKvCvOQgxlq9DjeFO2adCdmp40sELb2sARa/2g6vH/QVh+N62qak0LSqu+PNaZWJAIFc1oSWwYezjW0jM/Cflh4qyNHksradTMjEwuQzkFlG19ytVlDV88N1EViRrhUezK2SHZPbtLS9z506Jf6Iyotz2vZzTQX3W49YW0ClWmUBef3C//kI27bK1b/3RnNFzYhfENFSCtZMlK0vNHA1eZVDXedsxoeMFQuPnljA1PFYbfDbGpEAnh9ODeDB+Dhc8nqq/gC5GqzX441eOWxsn4g+fX1yqBfmLbXZnVO/fn1iaFXKYzgYMR359WKwfqQmDr7WAuOArfZJy/8/g06Obw55GjFuoqZPHzsvOwmxd1BDq4tQifP9dVZLhjq7jH0+89G/JhpZyl20RCy9wdTGjEuLilfMMuIcWjIKmUwrK7KGFVYRswX8k80qIVKVlTZNw5LMUIvPNkSQEM8mn2rwtNMqpsqm0YlF3wJwVqFx/Qnx+DuoZFiZzMjnUa/Hru0wGSalvTn/HHHFp/Uyoa/Jea2qwSLU6U0UY46N8TMHjKtc8Ww81jDtK8yHZLhQlnUR7mplYhcGju27kvHCA20vfp2zI7DaQDFQ+OrhvnBgYdqTpDZeWMOFo4aiz38ox0cvhFePZx4B+b3Wh/pvqUqKg+IgsJy5brtIADWqMQmnTF9pxHdZ/U9LQkEZpgQMqoGBU+PR0pREIuoWAyFnwPhNgPrVGevVu/2n+XyDDco2CeepuKQuTb1TR792KCONThqq3CYD5JwrQD9xc065jOjRNQtevQrTQT4lkhzFLMHXUWonk1CXVDAGst79yp89zyFRAIk74Ps16FnCiF0dhcM252NjvclVGxpQpCcMBhhjXOXMkAosE9M3akuW9nQ/haVvYHSvrmQPsYtcBxFsPkobIirhet74LQEgB7xPZjIfFE75mNF516Pp92+zQLRCSLwGBAxLXtek8pru3r0SaOP1jPcm9RC5y+OhKXZCdz7W+OSEPzV/+MU79trV4HMp/gWEj+WQ1qV5tpUY+fCBO9JpigGOfJ8SXCBqIBbiAoYYEAlJH98EBKAeeHj5ec2ze5f6+1EkD/l19pdR6n0eau0QmKSYWEcbhLoGZt9tsYHoOnceSkNiRIxmAoNIfIoEfq6VhQ=="
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000957 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```
