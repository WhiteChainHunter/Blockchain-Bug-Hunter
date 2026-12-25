# [BBH-2026-1-001099] S1 High — Sealed (`SC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `SiaFoundation/core` (`v2 (core + coreutils)`, commit `c88061c7db`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001099` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [SiaFoundation/core](https://github.com/SiaFoundation/core) |
| **Pinned Commit** | `c88061c7db72b7ff6977dc2e4707394105991411` (`v2 (core + coreutils)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:08Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b6b3d1be3cd1dfaee1762f189e1a069d9a70d232b63d791b28fadb84a28c6d71` |
| **Plaintext Size** | `4629` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001099",
  "key_id": "SC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:08Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4629,
  "plaintext_sha256": "b6b3d1be3cd1dfaee1762f189e1a069d9a70d232b63d791b28fadb84a28c6d71",
  "salt_hex": "585c8d847ded256a2cc21c0f393a5b180b11e6a169fd7be82038981b4dd831d6",
  "nonce_hex": "20721128bee2c3d2f38d9690",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001099|2027-01-25T00:00:00Z|b6b3d1be3cd1dfaee1762f189e1a069d9a70d232b63d791b28fadb84a28c6d71",
  "ciphertext_b64": "iG1chkOK/pPCeTVSYXxMKy3WQEU2oLsXNTmhWC/czCgWQmzOKQdslFVNmPgUXUzsxqBQbIJia+cL0sMjX0hyMDEXNOtS6D13+KEzmTUrxqHKoqv5qhNzsj73feDxkyEqobd6Fn9f2OmB/cx8OgpQ7uIMiXQIr/3CJXTgAApstLadMcdHTIUHCIuuqUmhtiZjyiFp8aQHOx5VfTgypfiT4pielfNiDVw0c+Q43uPdKpuclDasNKu7DXUpxQvXF99Ha7DnuBn3XJk5oIIK8r5v8pCAXXOT8MpwHaObg3+at8DAC6M5Y/EfqMUroIUCd3ITnWXckea4szo3i1tdt1L7XE7dtDMpkYD/wI+dUBndnuhBgrNUbeN4T+fxjjL4vASOFcR017WSmwaH2Oy8wvrTJfYA+t6tCbDddavf8PkytNIu6kON4UuPe0pa/HvePMkIWOyzCOjUUzzOw77/qag1iCtyW3WV13QctYzJifc+HenO3WcUsGB1CbufHxvI7WaCSiiBqOnH9p1hNTgYKz2Mh45U5sN4NiAwwOB0S+yTpaLNcl/8NMVwprLX3SpiGZ0SUvCCoRzXQFjYNiwd5NWoR2CzgVW3PEC2Ji00hRirhiBZvdxX9IuHE1QLGyF9futwED/Mxn8YPn4qzf8T8Rj5ZfFZaWrD7ew1ZxMsQ2GFl08FdwayfGcNd/U6NZACiBfB1Zidr+cZm0/t4iV0rQ9Y9XLeAyb5zzVtP8lTR9O92QDbImiPxlfdkN7Qw4gmfRBcrongcOpyA1cRPfAv/VGIxXWwGvZqu6sbBsKh7/57llM9n45HEB3/C4W1J547y/0+eEO9CpbYVsPKF8jhopE3uZgNqjnA3hbcCdIcABeAnt3m/dzSWGMIjPeUI4iC6prIr9ZO4QdkCtZw1AMwtVdoC3cwYwBrU87H5W34ZIfK/VrKG9YLu+4iDBQEHGblBqq5pkKKvGIQKh4lTKEuuF2S5wJE4um9ScAm+WS0ZxtLKjTxjF4LlwRito0mVWPbQ8FzEfORjM8xsrRvxgThFQES1d6QYHCz9zup2bsMdqKYksWbe1GnO8mpBnkPOjm7Z6EPw9TdScYnqY+tYGfu6g7zQpmxzhMd44k0RNGgieYISxpv+mwFS7R52iuSNyO3MUT4g1BKMbASJj9CaVroHILmB3XRUU6uOn44JY+wCQQKRhJedKmMnL9e1+rK958qsbeVEoHid7q3nC/ZpfAYb8y9/i2diTvupcqr4oJM5h0Eo83NgAiCQplhpYKNfi21t94qNJD9VD5HHhpB4Uhlpr8wqCLOA468vr1r5PXy1M8ZMopKdBLvDZRO+bY5VRAl1FzxdsljHlRklXK66c/c+67XIWXuQ05rdBRl7pXeixBV8x3iqBRJAHgA4euiVZ2gxuuRoze4icFOT0zt1vYVzp7q2PlxUFLpmI2TBNbERzgMZYcsFyiNPWyIPrCI9nEg5XBqKjPr0HPDfQRQ3/PZ0fop8pHgSLjEa41ZvAfxZNe670nxkPAmA2oYUCt6lYbBh9TWzJspkG9fe8GbCAS2xhEQaF4C5eEtfZSutcHuvCfqsLAPyG5ilDbLEopaWZOTw5/5SVp+uQApt3OlWZSmSBGj9Qr2gKK6SNwC74vpk3HZH5og6GBXPzcW09uOIh1NpDLIi1GzEc+ShtajdfkhTztoCkD9thkTywXLEryDIKWx7vCCAPHzfM+ESL0Mg99a5r6CJx9ANlu9Q1HIMEUpoD48wE89gh7wSOBU8hgRmf+V3uMqOqQLPkTHjBleIb7AKJNC+sPl0kBnUfDqm/P49KkJvcsn3UTyQ83nH4DflqkVz/j1infKvb5ckhK0R9VHi4eqMRmWU0f4NlPtpG/a8TUkp1d4JFCdEUCNH5k5VXwFa/WPtHbPKK2yecMOHDcRcdPTvkLnonRWqt1ikEX6PZDif9MYYUyKuXg+YauycN1L3xqYBDH/PkvFve+Url2/dU3zQL230TUSMD2qX2aDV6e7D8GKGCNzty2YywmqHS1055Wt0DKmLv4aezD0g13VUS/ItOZF9APKtnCxm7OqEH53Aqjw0hbEB09AUtq30JVkWiesSwLiJ8UNC/TJ+vSIuWNRMzvwd0ftnZWvwBlO1XIJcZmiBDt9pUINj2pYWPA5buwCTPCQkPLTZrm+IMq3ErEn16o16c0mqfjRoQUqE64NuvKArpXnDNBuCdPteVfJokF/9H5QLm6PU1wscxFG9HNAzHZZ2PQH4mtk0WgdqLTXgYzPbl0W0ctjsIzZcJWhXuqWlZZ2Kig0uw2IvXiVRBGBoq5u3EbhJy1VWIGKlC4ZYdA1aJ5jg+DMmoQ/IYmLrDAywvHlx8Uyc1G+HfNIfnMqDfQJv6fN/Z3+MR8S74sFxmh4uwXR9lM3izZNBy967w+RHh9H/AV0sEkPrcnaemD6h38FJljhjbHzVmcN9ZXCNQtl9FjjCAxpBNX7RKUhyRzy66ZFmykpZmTID1HOBAgmu5VCZ89h5wr2W1jPii06r9WYKPB+Ah6BJwDvmwYGJ5xw5nF2lB8RA2S1BpKTzGZjrb3RxSNdRU8AyGbbIfbc8Hq0iom16fAehI9fvWY+JjA5H/cuklBtklmww7k+3KwbMc4JMYVQp6NLE+MXW5h34ylsrZrPYfCKIAEfMfHqaIdbsjzyRKHcb08qyi5/DtC/eGJXrzIIkmcXVcWMEMNCZXQA3ukSFMdBApfob8BdawlHDrB2WhEwlZpfbgWVVuccGr+K+L/Stb0RziqIJS/n5CLwpIzSti2ZHmZAG5tHU4nL7uP9uQNHjf8Vps+d8P2KoWsclMEQe3uHr1gK6EgGjv+DFEAnS1cqKbrx7tc6W/zWBOtFGtGdXjXAkoBaedAp6v4RdslZJAz9nfeApXrwqIRrKL6dRjJjK+k4Y9MId2fQxmqixXgfmLiGjwqsejmI0yBynY9fwU/JvGMqRvMgYadlt5CacQG9o3jucR3wmW919raWfNTMz8MptoH7vvr5SolVRDeCQZRjQfRiW0C6aw/l/PU3BeGRLYlwb4A54CB1W7iDtkEn6Ga4dfAni61o6dyQZODCVb5vykpF4RJho9hCL4/ubFwRfpBAMLDo3e+yCaOwYx0PTtituIfNQgkM8tXdahC996005NLduQHhrSK5GbqjPTrZa9SIwJIRjoVKjKFcB7CaY11gZp5A7RMTQqYaBPR3GYV7/m7DZMjxedmO2HTnt+ppI3P+WUpvrvqkZOysffzpb/w90aX677jytiFXrC9pT7IDIBBn+Bka/I9Cs9Jy9wjl5654rg3azNksYEx5EfPjwbIh5IhhQKmKq2Qetk35b92ov5To9rYYvQ4+/cEzfB3CIrJ3zGoUvD4ydYpfz1HMZZxId3u5h1C779TSnEfuzq7FYicjR6jnbLREIkQahxJFLWt/02JuR5cuGO11UiapU3mxx+wSGbfq9buGkhRlVDsmCbybvLfNua4OhQLZb8avAIC6Fp5XP88PJR/v10OnXYhuMRJcUL7hqIsKeYtMJ2xnSACbefk9sJlclt+lPwt7os+Tw/x3fGFVDEhjIMiRpG3Bmd84pZO5toWgvpgzrvkUnIXDEtbCcHpvuW2UresuMzK4joqUiyZdL9nMgLmnch/DvATNvMWqpy02al2JpnSO9Y5g4Hxy8fWmd9urN9jfCyRtkB2uPViYfMvg4P5J9GaDkEDp/0Ed0+OL4XdpNb83Ht3QtbhWQivs9VDEr+YlV0qKmDhX1SBMtam77ODJt7QIdmLKvJmg1tN+yR0eB/OXkq/3DhU+8EKnjn9umy7I75wQIAvsEmmdtfOu7dVsmWvvpWduev/WZj2Uf1TQukIwuat26IwoNWtbIxwK5H+TLv14zK4dXifnIZm+JyxHLzPSe03SrXbeGYvRkBcdj1kzHHk1ClemrcDTjfQoTE2eQXrZRSqdNbaETegXKBl3xm4j5deZTQiYlfJxbMxhkXe+M7OlWy7GGZozktiVGxmLAdGyYvvPV2diCgH0WdRQrJmyPzlDY7IbprszJ6lb9akY/ou8YC2NFm6ECWLzkhHM3L/qqU2FNVkkLpaiQU/MsfX5TpmiBRALNPLFyqUg3eD5Cj0CeISr+AYvsYJXJxLihAy5bnRpv5uCFy/c3X+LjKBIg2TgDfndMqAhuuTQJmu5pnPt08zxqzC3vQB/CmaG1U4rhsJ0nYORBukgsmjqnuGBLSneHTU9JBftvlMtiRqIDHZPY19KtEETcqCajLlITJV8ATJ8RqwPtvq4/lKiDUcSHa3Ir+qB0yyesGalbLSWmI0fq9Ie4LPpROh4dtdxzCSaEvenPg/JPvCqAZEHxNmU1x0gtUG7WhmmMb498NVSQaB2VOyci9hjJT+x+OB55p7h3yRJljbiwdW0ksqi8m3YAIMU08ofPEzUJmxnl32VJLEofKFADdZnQlAlPKBsPmJ4zKjlpksRWVfybuC1NqxQZINIfrSrcX2BdokUPg202X41dzRckxKfUL8aeZMTDskgQhJcbE31EA4ooVXKjA5HbndDAN/gSTY8RpPKCnGSEMytzA5dcuRJFnlM3XItzw5ZYkntIi3hkm3C73RB89lsuXRVXU8BNGKFczEWSaPrt1/pmkonN2fJoxNP01vk77vx2kF2syqaPFwrhY/VRqFNiUviy7/WpFnxCn7ehj/lhz23Y7xcBrjd+4dkq7eO4tuYOR2dr6i1qwlMdmtXoeCld/8zLUXnQO3LEjan4Kfu0ucgbHl3AC6tdMUEaLnSO/1U9qx/1FfPkuYy4N2ar2VoB24xd7CuiBRwF4dD285dNDC19YcHkgWnoGJY7/V7nt6krEQZyPw9a0hkXSxxMR0JUKN4731yi38CG9gmOKotErkNBScSi2CYpOq9lFrv7NkHPzjyjyp10lzVW2pvgWNHJpK8KywCNt9PEnpbrIFyr6NQHunYCZfgVvc5okr1sXPgJ/jp4tYOGJuQpneWmpR6YYZlaoWbfGUXl6ld53cjmh72o/3GvGdLbiHjy4DrWNSG8rKPsdU53ly115oyxouRYAqJ5rCUhM9hzdO4tCAJxkKiJ6hm4ZhLBwG8D7WyvcDQt5p9fYFD8Nm1T+ZL/zdIEA2YRljgigfxwGvZQ2umm9KpOYTjJmxd6LRbF5mcUL3krC1p2a8EgxlFOnGe6zDFwSM4ht0TTtk5cAHo+yGpm6HtGAFxnfVmepqxanulqOe0LSEmYFi38qanuozNopD25ASVN+45Qo8CuGCWU9bxVUdMypGxZYx+W7TAVMarpvRPEvl+DcIbgZwt4zaeN/wPJRiO42qnfPmALkcA7qP7cmK2UUIaEBB7YIE2Aa3Ci121i0wCFBroCxqcUfRuhqTjAu9bJ/HkQHd4vK3kvQZ97cSrWpPWyWltLvnGkbo2uWqVVHRLMNeys6fjBhyekrrdIuN9zQr6mz3HONBMZfmz+c95ho+qKXTUxn4MobToIjUQD7mlTRix/RzQnojbFDsJ346a2t6agEU3Z7XdY+yWjixqLckTpqUv+hEMXgqLb084OAdLb3L/foi60ZOGObDFW0izRZAPNS2lXidETPnp0GirWo1ls16iDAikrbInlHuYoXXso0sjbd0aVmnd8sn0C61Ko5Yz+sYvPwCeEtCiQY6nTUsheMKdSPwiSjFg/xp6ro3pv/WVU8G7tzbDHvUkRfbua801REa4upCF3eYNE8/+8iQdL6PJ4pK3jeEU2S+n0PXYhdFc+NL5ixUIpeIRVxu3PDKe4ZXKFRRGQ2qVDgPhkmH3HDJib8bI6SGFQL9XkVeS8vw3OQbNMxRbmW/DokZLxy68nUXp8c5OwpmZKxVF+2yNUytt6vraiNlLwqIE2dpJ1URARxKj5XZ95CzR+h0PoEYQnE8xdr1Ud/P2mS1eU3wl+94g5fGEXu6gVcx7rDGftybb43HBG4XpzIc9hIxNpuEow61/LFFZriWSqyDUhv2umGojeBLYxBrVwcPdOo+ZQv025hAv8gJL/8otLLbySmGyi6hVcaEwadrsKIlccqmHw4sZx3dCZaexglq+NvxpjkvqoOIgudBaM1LSkVz2bbbSKFwiYj7XJhqS0bhoX+8jNOAvUidMhBF1rcUTJLozDLjtnhspYDj+WyRbdc5W2rfwS49c+uxMAOApxtVlHhKfEIyXUt2jhfw+4Dlxu9Y03gDqWPht6g=="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001099 --key-hex <256-hex-char-SC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```
