# [BBH-2027-0-001190] S0 Critical — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-0-001190` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) |
| **Pinned Commit** | `08797d2a17cc7e4123bd59a1a1598d44a441726e` (`master (RandomX-v2)`) |
| **Embargo Window** | 15 days (Sealed `2027-01-02T04:40:41Z` -> Scheduled Unlock `2027-01-17`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `shaicoin/shaicoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SHAI-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `845c7374bcd96f1704dd92d2ef4a62bb9b6c185360d20248738dbba98012fc75` |
| **Plaintext Size** | `3590` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-0-001190",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3590,
  "plaintext_sha256": "845c7374bcd96f1704dd92d2ef4a62bb9b6c185360d20248738dbba98012fc75",
  "salt_hex": "e2af5049b1f434a38ae86cbdb1feb5f2faba5ffe75bbe2c020819fc3ff571e57",
  "nonce_hex": "d5a531fbdf10bff14e3a747c",
  "aad": "BBH-SEAL-v1|BBH-2027-0-001190|2027-01-17T00:00:00Z|845c7374bcd96f1704dd92d2ef4a62bb9b6c185360d20248738dbba98012fc75",
  "ciphertext_b64": "gQ1LLPs+2a1rvnGxNUX0YL2ELfx56N2Kx5rA9dtMMdJt6C6Ktk0gy3EBpOncB7mVqw/siNdpjE0oupZlfr39KTXWJhkCGITWoXtccHb2AocqS3LKynfRYNhNNyHirY1dpKQspcBkZegNIggspvlGrBxJhq0/5VKQ5b+Fm85a1oUqdyb82MYUOwpttYBEyBMXH7H2g42N/fyTXtaFMmB7yDqeHuOF4vMzqGFBFljLzXxD5kiIcAN13tp+lQ4a12HoRFoLCM+uficGMYD/6SL0Avex74JzVr6ppx+UYWh3/XOTeyOMmeRAXJgN14P90iJ9VaaqQ7TBRj+JzKGvHi5tWjiLvcQgEaS6UX4AV74FGx7q/E/MxDY4P3mgXGQCudw4De9YemeR05zGB2oNCONpGGgzAofsb+WL/beeTIQINIma+ALti854zDpf8+a3UnAjM2yXFSdJ9qqFHo0SNQ7lYmJ18Gm+bXel7nPtl+JoHvrRrd57OuVITJyBIPTTg33sHy5LIZ4cTxyw7ylHqBuLTKu9YdJRJ33/YqjtczQHwum8qtaU2JzJirxNt3kP5SA1Rrdm+6hgmyY6r5mVyKg7CX1W21sGX7WdXplyM/NBXVE+zUjMmtQHekUDvG3IE3CnJaosMw7y4VRRbZ9esYkSw8zJDDz/rtdMPYAwYbVV1EHXtZ5Rp5+98qeFdRTd66ld+UEGHxW1qiQOYDfw1HLUFh8+uXVEeO2Hp+LYFDrQng0e33K0cI4E0e6KHSrUbSl+ikuYv3aa87pQ0XCo23w9PAAUj0dPvoe45LTkWEiENUW1C998SFdbOXYmxBdj8AcW+uq/3D6jUzMK+TiKsfklqsgWtwVoVzzZ+vvCWaKuZc+nwdI5u9BytvAWxe8OZWox4+0aejJpwxbi+jFMSw57acdDc8A9hKiLenT0AlWxG+OUtK/o6Gdqy4e8RoTVrOFCOU5ec/q1tyOWWy9r4FVfFxc/yXcu2VBd5MIJ4STvuorRYJ/DD9JOfpzgvpljpSo1c7JX2ryxHrNc8eCApPV9Gf0MCGosyL1uUVurCIBLU79TcenWrxb3gC4meqMchXEH9+DQrXL0gfjzeTX6A6seMWIW3rOrtL5USRanJprryMcX6bm493QODuAh6mCZ5HJAMovm8/PNZbX7Lp+jsxLlGdQkUqqkN2AC/9+ozQA97TZ4cIqWgpNvmhblwNHr1UnAUaB6uRt6wTNZF52FeaovYhWjhnldCoyVf6SAgmp4dRODPA1P+PyisPp+F/N9UnnLQUYxMfnF03T9NgfGRF1jsrwgZFwHrz+YiLHoB0cqVZ3rskpapKhcFw8BheYgDjnnvm6nfTBKvqudl6Sill7pQ6coR7gOod45UHVnZi1xFNkGyJgwDIh2boLcpQYaqoFmaSYR2ho1KCPMR6sr0yY6bNDjPpBFcZMiXEms51mJc+4122F0+hgqrYhhD5a8hcIxCvmxhos59az+gZf7vZACSK1Twdk25gB3kLYc5oR9/5yU4qAlPgR51udoiW4We039muAt2XiLof/TuI9t2/oWrsmcAIaB3HQJ8mmjfz+QaTNkc7ZON+NUHJ69mB62i8Q2PCq2sloOOM8JhVXFyAxj8npATL5TX0C69c/ZcnlaFl+p2kP8bq3YaJ2J9E0bvGFuy4UUGVP3XYFkmnpKUT2dOBopwSVWok0BgnoOh8KkIj8+YY3QTg8MWsabT+5aA4H8mK5lixiIn/CQDngyqGgCltRx4fBZizI8JWoafgFbF2/H3Ve+7s0h5daEnEu9mmHrVosMFx4fQTS57WGsLOl7hafYVcLkV0eXN3CyfuvPvbhD6DaYJdyIa0AXRURjny2jklBmP6fpt258FlezKNYf+cOP3mpNnz7OW7ONnAlczNO5CktSklxlHQtGV5XAd0KhvDiepwdCGOIYMKYpt2jgt62OO0xPSvg74X0uA5woehgdjGY5jy/fbr++LzuekA8Oyxmqf/Q+tRy9sl4LdqIxdNfnGHBGnbEmGJDA6rSc2UmNw4UBsXwVfnEo8d2sKkwt0KDXb0FWo5wlUyxb892JMyO0zpC2CYYDlt0LJoo0s6nAXbeS5x/FSHI84kLmp3XKhdkQGvPBCXWwvtuKl+4Ku4pcGbgF5BvcpS/imPz/cVsCjrQCCo3A18Q8CChL+h1VmQFF9GTQK6tS/QgpdBhzyqPj4Zdql0LYZNVFvifimOpaq5O+tVs5Aimc744AZ3qJ0xqUYvTcuISCoXw5aiGa0QRvpmABWp5lS8BXITnCX+Rgt0YuuTAsj1kLRFygh2n+dJ4ANzyBNsykG3TgBz4kmRG+3geX7KUncAJ6QXNq79nlaKI7ak/vNHA+3SDJimMKjCJB+qwmplVdTSChkhYEV+rzlgQKAE19YpHtH4aNUZZDIzF8SkZ28DdxL5fxLeJAR2NKHP0ok2x1A2LHoXA65AyN6+c9XNflSW/ZzL/X1BmoCX7gX7rJ/9/gVhf3tJjI1U7euJwkeZtp55X7CNGMB9178+MMo+JMsOzaCJwdK7CXHU2jOv3O2XVdgg1BWm64pT2r9OGbIM73SDmvqGlqq+tQSN33SGTLXa7L0+mVOiNH3tJ0jLJw3YAUBW3im92/VPZ3NfXSRuiEKN2uAJimiYwpF2+8fno9TyuATsL8EM4mtj3qk8BmKzbkfV4z3xw4GItStOgNKbypCvi9oLVErVzljJOFmXE19VnlYI7PTfAPWor51bVbFNm4PkBEZs2ILH5JOM/je13yvkfl+xyMEU2gpiYl98Kmew3TiipMg7x0uJlOvn8JjLZyRJ/FCca8WzBPt4S/eAc6xEhJT7qrfaUL24KTSe78k8LQ6dAG4jKCiHOq2mBdj3XYoFFXjlIr2bPsUWACAqeFemGtuV8nMWZewniP64Q7hfkS9LoROW1E0Pceew/KneywH1EAHpfIuuHzJVF3mAJVUi9Y3SRO7x6ppOgbDwHYOW4ua3P5314iiUfyTLWjEd0D6AYZUoTb5rSkU9Jf46uBy+nUtLXyDalUAFNOQ12mLKKCbfW5eavaQIbgHY5Xqnfqz6OK8RQMi04kz6VAMhuT4nagO7dpvy2JtAVWt6cTe9jtLX/H/oGsyw+mynjYa40Bj9/1uwIXVzWBvcGLnvJbVndhMpg/zvJJJ/b/sN4du1OwuNUupvEGuk/5NgOob+SiwCAdaSrhBtq2r6YOFmNitXPsIySI67JzBmjwE0B/Rvczs4s2EkXhAx9mgNpOM3J9Ms6h8ORuqvMfWEe2/rRTxhhSigb79jZEmL+CpqHnt/o0eradpkI8zYmI006C0DlhdmbpivjRmVdu9+NZN2EJtRvl1qS9MOlVd0B25KS8YUWuZNo3SwhMN7FFcj3Jae8nXJRRkqKubru5tQGzYnsiqxMvNfnyH8xNX9DagHtTV+Pju6llbAugGmWj2XansZ9ku7JA34C//cEWn4VwN4xMwAwpl6qGZ2qXnLN/USv/lbkpCJy7C1ioMYqTKQCzhNaLuQMDUD7ge3FzkmG56BDF8TX08tav/EVShDbd0lAphfG7UiImGy7yXeX5jICss6Xu8lBZXpbZ+QvJPYQ/a0JnNF4P3CB4KrXn2OBzGUiswR+IzN2r7OwucaVAXKWO5m7IxJlCkpU5ht4xSCPjy9izbPBjNbOC+Hy+rSH3Du7HFmQPN0UTvc2G2a/rtQyCMf5eMqFGqikMHJbj3mUTh/Dng1ksI1jow4Kho8oU3qK1BrEO1ZMBOvryX4pNFwpJVp9y6IGx6viaIVzwoJRN6t94H7ubMPlwOrYuC6SLoH+QEgVnGYLegmfap4KIbZ4A5pjjtu30tewDGKr8YG2MSOia6L9aApQNVeHO/1va7Rj9laY7+7FEmZVf8N5dlb9Lya6L8zT+Zdk093IipHGSHTrzb1ljBxyZWlXmdpZL+TU2YKYkUceUXSnoEe5NVgSM0pjqYlZPNQy3ry76oD4ZV+u/QXokutWwAC8XbJzHWhr0Dp1kvi3IJOwazh4t0TVSaPPIp3n1FWYaxjlmW2RUU5E8NbxeZ1by+IGkg8tBaMLm4mOGoP0K1VuIrU+pcV9e/uJxa2yTfdjBtYGKplYzIVKj7GkuL4CaYlN+jfkEu0/4KA6widXUTrN24ejw4W9i3Zxgy/XECbmdu2R9uAd7Vdh+H1UlnfDu6tfdb2Dv927023CVxqM3yZZeHylrpUB/2f+zk3qUj22o1TBxR2v9A4JVGSgIwJd5D1BrhDGyfh31t0rg5M5C9wa52TCBdeb5OyUUKdwySwIJDrZZMDBjBiGOAYSC2id6faZ8gVUFCMiTgOzttvK/rWMKl8G79tR9BjDHJsLN1X46Ha9DMUcgA00yNBVnmb7CnJI9FQFQ3medl8DnnYoALnPbkIcqivlX0ucaz9Q4sm/eGg2EqG1wj8jqBQClaWGTMHautTgLnJ2raQODrOqwZ8xI/yI9D9X19cBBXw0w5xvXphiA7LJhc7Z4BZy3ssHcd3lmwFasQBSkqvPrxgkrAtF+kOM6et11fp/34buEyKhyODtO/QJSPeYnK94E0oqBMYqroQyk6/2EZDLRGkaW9pdhpzCmX6rzIEKAZ/nN0wuZ7HuOyflhzt5IYaasMEE7M5lAF7e7FgDhPm0ZYVlhtOPwj5dzKaNGhOzfTP1NFK5ztheEPZdkhwedv8Xjq7tqFioQ36MGdxn/GrUbttvTZ2hXWWLgdO5wQ2niLvCU+g4VyfD6D060iIJ2ED5TzewWuIh6RXqaBlr3IGoI3OgNUH2Q/iwjlbbCgkSRvi9BTCsiPvcIDogW"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-0-001190 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```
