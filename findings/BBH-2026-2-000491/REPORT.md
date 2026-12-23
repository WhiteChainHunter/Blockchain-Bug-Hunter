# [BBH-2026-2-000491] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000491` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) |
| **Pinned Commit** | `2607c4629fe3eddad4e957247c6955358fc96e04` (`v2.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-v596-xhgr-7pg9](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `KASPA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `08d8985378d664ba0597a5448e7d0c2eb944a5365c4bbadd9a7b57b003c8e2fe` |
| **Plaintext Size** | `3919` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000491",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3919,
  "plaintext_sha256": "08d8985378d664ba0597a5448e7d0c2eb944a5365c4bbadd9a7b57b003c8e2fe",
  "salt_hex": "856a2c716e983ad42b11b6a21ab037e69626968444a085968215a79479d7f45a",
  "nonce_hex": "3c97246c40a6f9464276fb45",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000491|2027-06-23T00:00:00Z|08d8985378d664ba0597a5448e7d0c2eb944a5365c4bbadd9a7b57b003c8e2fe",
  "ciphertext_b64": "yW4cFPikCgKnQXb5UBbhiOewx9b+qRDkvgfcCKop8oK6AHUbdGXI8r5I37FozeUTW0cuE0KVCdXutxTmdDv3tgvkrH952euuEvzAJi12QpBuRwoEOs2uXiRWhmUmQCXqIyFJxoftgZUWq/x463fGYQHDvip4AWHSPRWWcHUPZsgE25pK2HG3PreZYkJBcsfj5xuWctygkrMvSNWp1dhabAxm01ELJJrbtm2Ka4WxwkHBXGuoXnBzo1uFscXbwc5qIRma1rRpwel27C+NLemjGln1/bwEnYwWLtQWlfllBPLpPGRx27BkeCnRnRDQghkbKb0Fl9yHkS0xSDoDDygxWu+mi50Ghj4m8MrzgSnco9GLDxFEeLGXrGK+BBten7DvfzjY6OSRBnOWduX1iKX4EBWOG7/LhKGJkna/k12vxE3rH1w9ras5wOrrCUj1pjrdGIrR0u7eozi5vu6KMn7jUeT3Y+3Bm7wlJCZHz275hm/+SomoNmvmBz9wjY5GKZSxY7Dj0RpA0SJBwCYgSsD5hl8n+kCuJEqwmRweZN7Fxpnd8E4felb6NmUC6zmhndrb9DkxkMMyEDtwzWnUQhBaDRTLWivMwJYJvYo5mTX43aCKksFEdwwpdtXL0eKch4OeBk5XFLpH6BzmHz9rgrCvPXfEq612e3+N3AOeRi+dNNEgppcmlo9xNkOvVuJSF6Xu6cVGxj/mB+nMBFNLmA1eJlhY6us59nxY8K2Bq6ffyeXEQiDBqvOoch91MwRy2LP58R2UwUMYP75tlyp5Qhc9Raq+gaCa3g9+fgHNwqfwJtuAo/2XO3PN+nJJHFqZVLwmEuUGH+kkjrAVih7kUCmqI9vCPPVBjOQ8yufic+KtUmwnVTQ5buw06cBk2d+NMxpuckwamIp9qN9grj4MJq29Q4YMWCUSs/Q9eE4MaQ4PF/DuUaz2+QXf0v/qhut0/gTVOXk6LuaA3er6F9onGN4kcPkJdk94pWQ9Z7WoAFFAeOGz480LeijgBPaG8l7fg3CxEzpJmbiui68xbXKi2CwHJtjKEZRcXCsHkgET1B3jbtOA3la/02jHP6PTqO0FgQEjpxqeZ+tdBeEntTdUn0TFcEWuejkejTqwTsTBN6Ys0c3lDBexwxKWlXf5cvNdlBUC7TYOQ/t7poREilyeL3AnuhJFF9wHI9Li+b56LNSZa3tzfUQJBFCOQ+rIYeMRDGako+ES9y5KxjFtIGK2qOKPGJNOkfaxrgIlYh+VE6neKZpF5qFmGDyE+glgeOqSfQEyKNKFcyAtSePlDGHZEVPFp3S46qWSsgrKLPuIGtulR2rmBEg7MpG6qW4oZMPvsliw5IYB/zYRFZazFlPQYSYl1IwTTMK9qPaZIeR2CgFvSECmLPiCz9vi9k7fRtt+aIJEyOi7rw0eYf0poZCufy3qpdoW//PIp2psgSlRUl+UWgu//uwE3scUsK/ySXDEz4J3dmp3sv+uXQ7AOGHIvmYu9yQMq+qgPGvh1WntSbukOqNJpGuISXdODLawudhpErVykNfG4Uf8RG2iM8ToW9gCPRHaIfHDy6lRba535iZjKmjx7JYmZEDh6uaARkeemVmsAPn4pSB4MOdbqHnywkViy/pEIe4ZRI8HInPiVNvcDwBHq5pZwCDjpbBPL+5junKXgdJR8KWlnxCUjiMFJGnDOiungrSERCi270oQAOeyuqqd83zaMjQaeolHzJzkaaRjxdEzWwqEM5ZSAV51rE/QbeF5dDWvMbN39gsXivmrJcjHLaTyrcRJt8LRCdPwuqWDjjnRcDwzj6QmlUP+bVdnHDqMYsbzxXy2tZHWlTE540xaAhAVUINStoATDYB3n0nf0F8dcsnflWrGAffWrMZJkfbtMezya+x9yinwjtFKoyKmIvEBqHmI1V5xrWQ5RWj4qOJcCK2ajt5VkYdYaynCKKodirZLNRm8y7Kw+9qWxHkXbYdht2DKwZ69p21dw3oeu/YsWXnGdzCUN42CcfDrDYBm6IGCQJKjgRBYzYpJPcqoj60SlMzqLFisMmKHDdpcuB5L6JojfcJhtoaYOTJBFFLloBuv4CzvJh2ivAYet5IoAGtyzq4d3G7SR9r+gBzyfMYiSYo9CPl26OH2qUCE+RduvwK2c5cly9dfPEA+kFeTDj/8UB2GNzcuMVJJR25N2rkSzMECJHYIb12mhpf/6oZ5DNvOiWIo7nKAA+mdq7mgjKr1LLMkyNdfic4qmLhMDpAlbmgusnsSRSIVtxGasnWmjJT7FrogbNHrQY8emizDi0+/paNZY56trkkhIgyDNjK50yXt4wD4S50xDY4pDNyJXngWxc3SuIGqgmqc9Fg9zlmZvTuqbSwSJ7LWDDRi5CIFRHfcVxs3ot86RmEvctRWZyhNirQJlOvfxD7FShIhEhP2kuwU6neBDjoypYqcDI4quEETYCLsqhFrNPCF443E3xaEy79POiJVEAPfN2WetUetVBgPk8xnQ5Uj6QEatLlTANh1fhkUhKjUrVduWuy/wX3g4dgQ0N8+JIcTAd7wCH7FvGAXNVN6YfldEd2pHU7RazKNkloWkuk3s1XWTxAZYBsaTwIS8v1RfVNEf5nL2B1ES1OAD/AiMceUBsWxeQFMn4YFk5/DZJP5ZO48Wr7FJ1XJ0l2IPuBmqp5dnuGXQPMzb+RfiZpUMZC5rKGdfPkhGl+0UOdgHM2Ru7ExvNXR3cfEuZJILsDoufR1c8QRfG7NF1o4MIUiDPO9arjaEJx8XGb7KOOAt+lOgOr02o5ffdlKYcbWV3LbMxUOLiYfvzAu41UBlJQMt5sS96KsNtN4VW5aqO9vE4sOtaHHS7rlQY8PKdy6/JHdcKSerT4ARMu0R/+nQb261LAhanHlC7Agye77exuE1XB926wPUo59K8rTjW7G7a/yCW3VCF0QlNrKxupnVSaFFHlISTkTqkGl2Rm/Hmcp5HoBx5rkG384icmZrByZLPrBHQ1RXzKubUTJuyUJ07ttgIM2hvoMeYVIas7m45gIBwTAaPTdcHsAnW+WFdVo+rAigD+kRr65FSAUIEPyx5CeNFzKTKr0Xf3j1PySKP7BexavYUKw1Lf8o+yia5tHLUCcLRpWMGTDluuucnyk8i0nZbwSw9wsu4yKvbV2a/Per2aDbOFT9lFdYBkbFqCOY6Kgq9TrNSaEtzqUyV9mjCDd7x4GROYXF1wQttbbtE/tOW8Dfwg2eDSxR2nC6oU+C94+GI/QZdp5QkDVzoGmZoPM8YjyRnjo9Cq1bQ0RA7LuTXDp5ryac0SEZNA3DNGI11pn3CUcIt+rFuGaGHqCv1/lSIhx6em2ScKRABDQY+aNKtOVKBjCjgYYdFaskwjQ8RvBWv1/GIUuNkhsRPbwCq59RmkAldIV68Sn+LCsLRzcqrVTmmdQv7dV/JQUTGF+9jOjAeV2BA1OlJV84Rsab+SWVGUrvZen7iJ97zjGHVpR9jrAxcu9cVTGq1k119KyTtBcB5R8KwLnBowP7Emh4+IYwdeNGI6KWnMaozRahBCPBcvUnVt662ZcoII7oGPQz3/5C9r/I7ZdQnIztMjCnkvdFzHAEUxK1rz3f3Ue12js5H3JwMkfcx5ml5HEIG9CSXwg06E/P00dVn2AN5XWKGGOLaeE1l1J82t688wELzd6+cW6bFqr/XzIBkQkwS3PMbcXQCBdMtGzQSrvQG1xNbvzHmQ/XMfF//wqbieksuOkybleoi37TKiaXb6Moi9XChQUMgBzKjBdgH9VqT7tIV/cxDAKoMKIVkR2fR6QrQx1OfDUgtGKcizKd7czHsOkYii0RoT3GXWMDRPYp+oAppCkuiqXQ3gQX7Q7xwY15rO4AgyywdZgra6fikYlRyBTIGB2sDRmazHQMSZU6pN/8LN65nD5oDxQ4IfCgbJmaX1MAzOMotMAsrOCr6dZ+Oaw83LAbUMrxwrfNXsxl1lNFz7L/fl5e7iC28ig3GL4ZpvoM36qCCZS+8ChaMVe1XZupsILSOt7b0buUuRWEk7AGcMDQJVvrCGxCVX8/pFk2qB40aqp2NuGKd26hO3amDpcx/f8yy4gXY+AnEK34PKLEKum6i2dbojYGoI5fqOjnCoGm2B2XBP5PpyRbSAKbPW7CaV9voMF5VgYCx9dEEz/d7J0iFZZAky3pcXVa9FwDMCr3N03LEdv1RcXG8cDOyQjqeg/bzbFRi1fSOqpGgYmyWkw4Liqg8zZZryz5j2A7Cd+KEo6LdmPR+uqAzfGnjqGEkId2a05lAxHOYXmr4SPDUYCZCXt1BBMjjn7ulGjedirCSefiuWM0HxX3M4sOS641bJHoUmVl3b4VtofwfWWJCLRvdn8t6rxh/LTzFYNWsMqCvYoOuS2L/olPv6EZ4xzapzdsZ+dUrZKlNcWpUMw0Opi38D3NswdJbbR/1yBw7YMAu/XDbospG7xd9vaHHsH6Bia7AkkQFT/3LjeND3oFvgKJHChUBgLIAY5R7e0XwLagOwbWF974T9vgGGBzurrW7UuwcDGIlrKbM6vIQIqhjWjqeC3u0AmtYuVrMcQc7GaBt/4VgwiJdRqcJxb3qrkR2192na8YeDYL3JSW0Yi4ZTfLNumW+GsPpHOseNcEDMYhQkNtRZwfsC32EGyEIzCBBxcvSY+Lci/d/zdL0nz/No40BqpgrmESQZxz4oFGn92KfFNaZl379wQiIPYR9C87l9pCi4NFBdUL5AQeemBwNxG/kenESARzGDvMy6vyu48MZrhMjaenGNommA0EycLhEuG3RH1F8zJ3dfsUvma2OCZsoSuTzKGdtU3DPKtFGLCD+EPeSQxSl+viV5J1xYA7rd6rdBsLtowoI/6prB2o8LHPe0+n6hf8Q+4H9Y2NWdqUV7x5oDjs2c7bTdvr8H55JY+FwK00jENfzQ9+OyFr06MZJTS49C4fVoU/yYSbgwb1ewM/WeQVh3WwHY8HRdulGiQRZ/IFOAuAxdobZk2ejzrwokxuHe7h3Olbs8OnsSBpe2vav2xIptp/fvjGsZrt+zIGw05R+3SuLHta5q7qEbeJfkaJ1N5Wrh4pJSPoGMpR+t7Rup/P56oOdKgbceUJ+3EMrHUqQinYvs/yO85C0Vl8dZ0R8gd3IGVsudEg0mBOr4h4qFNKne1e1iAiMcWbXujwttsf5T5I3aHwHBp/UJBOXYr+pRDXDQOmkHftIhlCr4c9tb80fHSDYjPmvC+AClyNBJ6MIqGBIsyYmfZCKtm6OHWvhs="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000491 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
