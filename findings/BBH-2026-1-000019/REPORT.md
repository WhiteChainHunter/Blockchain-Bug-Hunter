# [BBH-2026-1-000019] Encrypted Security Advisory (`NEP-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding has been privately submitted to upstream maintainers with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NEP-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000019` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T03:08:26Z` → Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-c83h-rg6h-vpcg`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-c83h-rg6h-vpcg) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEP-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e6b3cd3a97505f599bdb956bcef904e50521f61f8421e57fd1b3fbf6c5772e6c` |
| **Plaintext Size** | `6257` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000019",
  "key_id": "NEP-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T03:08:26Z",
  "unlock_after": "2026-12-29T03:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 6257,
  "plaintext_sha256": "e6b3cd3a97505f599bdb956bcef904e50521f61f8421e57fd1b3fbf6c5772e6c",
  "salt_hex": "676f8a6bb17ac1f7b3b43e8cc666baa457a4dd5e77009f8f8d6d5e0fc5cac6b8",
  "nonce_hex": "b5d120435d50357762fd9c80",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000019|2026-12-29T03:00:00Z|e6b3cd3a97505f599bdb956bcef904e50521f61f8421e57fd1b3fbf6c5772e6c",
  "ciphertext_b64": "ABAOpBk12A4opcyFI9KeIe2YX6VqESAgSuVTrZIoc/c9h8UsEtfsNGSPqxhs01JMAPvlRckr0m4cBUgKA0qPzg48RHh2bcdcFikZFwUDV28CnG/qvC5Dwny8Ay0U16xMjHBODzwcKMdp1xqJJCDMFKLAI9VKKR1UqFl5bdpPCJsnA2jYhJXOmWqBjZPiGa1CBT+kkDs9EfT+dfro1mFoFiAxB9JbGTNTuMvtB3kLD/Z/fTjyg09fqB0DP/wSvbs8/7Omns3xR7VpdMEg1FxbAOmA140EASooi2x8T+BpMbJaZlGyXrhsX2CydlanHg8795dI9A9vfpBzaXsZWVBgAz/yBSRXfffj1P7/Yo/dZtnMdE0biaePhJJ/mnoNH/tKDNO1P76xuV3UnKL1qKD8Q2W0AOuZdK1AzRRiBhTZK0D8MWh6ulkZVkaT4os0LMKxMt3c2TsdXKro8IxiELZwvmP3s1v2RB7S2kMP4gqFvPsnOMzd0mUGiWpDE+VA4GYStjgaKEkgt9maygcbsch8Dj9h32ZY4AAAQnlKX6rSVQegdn9DZDtyUzdJ2V4OY+dpfJlpIs8JDZYx9RguRL9egs0YmhYY6gdt0go8to6m0I7LAhbVN0pGz0LoQb9LMCh36xqv1KiJM0icgEKHEQat2SgRt8wq7hYdrgrp7w3Y1X1F82AuuugA7q553i1OC3NOZ5J1PBljkbycDKmRemF48G58hiyeRYPG3a/AsTdPbRKbfsZ+0Votw8fJph6SkLB4hSQGngqOo2hPc4dYT0Go373IAuM0V+c3RsqXzHdsmpAVKpgAWtox9nsK5A3IWqZapcWJ82NNuLIGLEOv278kmo8PmjTIxcZk62He8i99lJAZdVDiv57DBNSsxQaMzVNJ6ZTwv7eMswVuiRhEiV7cROg6DHQ07qI8/icv5Jyj2PUL8hhM0WK3yDDvP4dTHDU4jUbWy0w9wpzR3oiCXbEOSmierZ7cdeM3o1wMrKMbiVuVaoQXI7njMmXK1+LTm3wpRrNU2rKQSnNUIksPcF5yw3/ilxGT0s9UDkY6pYdg++7t8AdsAHg659zrZk/HTEEL3h8nGIjbRubEo/lt91MwDT3jyjXGoJSC/9nEb8fRGVAB02bG4YDoJTp1IDXYi/Nf5PeyVWtZVPNpmX30EHGmeLT4SUuvZ66kJfc41NFhGg499VHvvQia81S1bJC6OR7ZUGN+FquQaqk0Xk7fhTEmxoTPJOBxTtdeo47rigLTnovHH77JOWUniRRN5RaQRnqKVI1lWBr+ZPeT/9QrcfMWKpWxAgrKhfnQmLwmX4EHL/H0NlsQLiWoyj1iZTbmZNmkmEJsEsBxJJN/Rjuz54GOilLHupZqSbrpuIG+duO+2S0UWkXnncX7l2dGZ5Wu4thz0v1x39CZyqNSp4JT2+yEqTJR0xxGsluBDM0wtzG5nTCgp8DAkDMgd2mB+BDggiyHNCMyId6No6lJIuCmAd+DfK0iMPj8FLjwjN0xnXuDJXVpT5xItmHzAQbEH+w8fGLCHw49jeYMs9P3Sz8A8kLP3z706p6NRb5vNSUdhLfBg0n/WJ7URyIrdf/bTzjinMapLLLBX7vhyHYiB3bAbzr4yqoEFQUZVEHHLQcbSD5afPjiHnC8p0dSWAmo6UJkwlrbFjm7TXQ+BMNF8Lja+8iGs1kp753DH5l6xjokCk86sxDFsP6343900/eGQye8lP+vKpeYymPz4KRq/HT4Ng5K9rwH85FJHD6klTYvEFXob3XvKTpQJQgp1fj5cAcDXRJxmxfEBGt+zAT1h0riLhfR3orapWC6zmVH4FslVaF5lc4RcX2Q+UwWk39l4STYXyIzdbYeKtAbriPmwYri63aeR8n2xEBpbL0ozzBIOGR/nG795m+HFp5sX5Es6D5YwpRA3HeKPgsurH7N67N+m3jKCQ1Pqfkzv6zhuB3LU2UZxrX6gsEfTfOEQKb620V0tQ6wPOM2SRTPbWbtvC14/5j8/7IaEQ5mS0pq2K6tx6IROnanc6/ApKxI8+ufNzxlVPJBDmvNO1f9TiJ4IvfBtVxUF+ldeZCCJHGrfikb0YjheVAWtlX+5pu/vSxbLjPRFcc1LJPvWG89khsBKbXbTAgRXLdKOXaUQzH3pFNPnnNEtr/thyQGbr6GCWNop/PYYPSpztjQhMe8/Ssyxj8jsmh8Zt+S9qDg+xblqjzVrKeriaVfIGweb43AkoVFdXMX6iNgdEx2DgCCzk2dc10q8Jsg8lVvCZDZzscGWtlW7XcFn66ynztZnCUlDa9n8W9TDHPILV03sCDafiYWv0awjW8bCpzvxZM+XfAjgZC8DhhcVPy00LLq+rcz0DhcGQg+K7vzduapMgWOiuE/2QvKiUTCDiOUwwEs4vDALHxQuG8FDp0nUYfGX49tJZQMxGOZLAvLZCTGA23I0zny0VMu/LCylQA/a/UWMmlsDRZ+OswvF4etLTk4T3Bw4tLrxVYDB5BVOogNIDHMteulOtWLkGzNh7G0ic+vy5fW6pr0NTXAbOtogy5rLfV6OUjU83saGwTEUp6H+RwPzS8sif2WAEbAc1NhwPoLvbd4VhMK3R6afiL2CBjGFc8+ziTQbP7UGQo79lFoLz5fRMP0EvbfKgMK/n4ofQLeCT8FxIDiCrafj+M7sdXqIJ3bezGFlqwerGCIV3pC7hjz+07OF7tajVPeuNrbKedYY9LNcfZSuacVTtMJHlHqmzGlviI5h9Y+jPkgH2trf4+6bJ/v3q96UdeooJ6dB62rzN5GYIgj+8xnJyIyein90Q2QyprijBqAGaFGEudd1dcee04jLMU+OgSlJB+m3lsQVtRMw7gFJg9HuZdmraSa75hOcrLD5aOgBYl/Hd3n14xNRKlQ37lBlAIjveQluqbbz2+uWhxZpSUsUItPcHpSikPIJktek5ZwywaEKmOS8C6s1R+R6/6Nz6P4ShrS9LNTMfZhijlDO9ptF6gzfrrhoTactUVFXzMIpSiKf5ftFaerQUKOGLusg8mnMoO+gXcb8LB7FrRh8r3tiG6Xg8RvBGru0GOXItvqVU46xs53QiE62C2jJkdDHd2O1lT5epmQOdObwwphKMcxs6o1e7wuGSwbzz9VO92wQkhFTHueleGPmMU7+Jt0OKulFgl2ASlZctoUE1RIlgZ765RhN7ndF0f2j7suY8FozNMHUc33IdISw6u4wSgydv9vuwFNlkYUECrdbCyYFHskyYguoVp4k/joZcV01xGy66Shy2BKJliIW3fr91gpG/areBUotZv/gqWm7QRFqTOzAHkHh8TtFEUlYerudLCSb8aazqRcTFWuKttoz/X59U3bwoz5tm3PHil+Zo3PXpaUXidHcoqcgILHA+6KEYYbOLgcQBQyCbmM01Tmpq70LJR7XJAjUpytnimXkq6ou4vWuo3tD5gl4bXXJd6KarBtKqKW9uRn0yZ+uKSPKHqBo+xsMIsUxEYjYa65IL7hlSwlN2QI23XI2D6upQHW1s4IBDIe76EGYrGgLvoslrqv7bqC21vEY7OR9DthLyQOgoLV/TcN0oc029zGY+TimGbQfAvfi1qMv9DFQWtN3Vsd5gpC7arGOOUH/03+qPzC5F1lTxlZsfpsErtEvRRrTaiR8+fT+R1pvXYfTfKbf+B1Y/WWjF1XcfCyyhLjqsxxonjzjfh//gCynAQklNrNEyPGc9znD2mRafxxdn2IPUYFdkyaVmWl0fCK1sEgDL9JD6xYvqkOiKoyXRzMjtWNp2qzRoSF0MmQKp7mI62mE8Nx2h8XmkJ7R+jaYeQtXUvD1+4PNRMs158Wl0K7tTNL1TzLZ1aF4usDgLu76CoDuGvkFTDqw6cxi5ls3okx768HvVINBwTsN4Jga0JXapK9N7Z/o9rypTkm+rPTJApTNDXrVyZSQ0s1ZHvy7deaALfX6dspweKtZFb9e1J5/tTEXGzrIxzgHBvLhuW3zNpmwASmXQkmOMwYQZdYnxyC8qGVwGNlbD+uQoAQuYsqlor13t49BQr5J7UnVl1yOAxrN3kVH8J3mule48OLnTOgYXTQLrbJKb2A+YACu+2QXqjLjlgFR8Gik3vfnGbBAn9GApu7PYBrjf702aj6t7yUGFCkLa3Pr03VV2NusSXXqZ1eYK8W4l6UXYTkEaKpltqkV8jZ/4jkpYqFjIYdwvVJBiXn1ioufS2NQbe4jXlUP7svCGUPR+9zoHLvECUSVWHnDTDy7vQZGyiwtkmE6tmqihPI+SEXUbyvN31WCKSUXmQzTmssjRM5X5ospsGFrgHGDF7B0EFOBNwErxHtfq0KjxmcnODngQixnK/JoaAIhJ442QQre5r0sZvtGeFf/BNNiAcS+K/Uw7ir2DmOho0z6l7lBMEMTbvMrzbUNpX+CnU+8hOlK3/4wpfcWBXVe9+fhLkMkD7nY04z+bTohhdqeN4Wvb7BeApvUUcKp5CpK3D47RRGLHod58aWrNmY6mPORteBzObnVWflwfIvK7PsW8WYm9IjhSYEz/9AEQ4eXhNWW2J72gr89JCKzEjJPl/tpXbUh/G53y5a0BdoVQWexaR+c2xGc8qa9tG/bhSOPfd4GMxxqXXKIyyd01+I/KQByMdt8rAl4xX7PjfDNpYzMnJUDZP4MTp4gw+Nm/TuSVSeAcIevfAeZ7d4LJuZCRT42pS1EdmN1xUMuBilLAGyoeEZeb8JwrWfn7noRZcByXl5B9MUUSm0JXHhxufzwQ94itUrXPKA0P/mybDvcZae137bqz7yqSLI15IpxTlDTzpO6lTDF6uq00XZuHy2J432yQcWyqROSer/xIlKHIdQJJ2EqQpbzQfFLAxlXJt10AI1i4CSX/humq3c9NdncsywCW/6XIlXZwoP30b9tYJjH0jpPLHb3tIEXIkkuPDANYMY03VeC1ZvNQHLZQsTbTIGh6yh9RBzYBcoB0SGFLaYRm3oUqYEMWA0O6JlitZAVp8BJNPvMTyoB+n0ayYMdJu21F08qwenJYe0DPQp0V8ZOcYcw/I7FwVaKa5tBcTUPRcGdCDguj4uqIRguSYoF3xvOdQfvJ7QEwcPTE+0YEZ4hcUde+wxQja6GkkqT9+ntthJ28CaG8GFjk8GdJ+XcS9j7KruBPZMDtLc2+wYGNQcS5t+yWk9TF5WpNMkzWCZro4r+16AwH80NA3fzWGuWFJIYR2v21eKqImtzt73MkC6+KoAt3doNl+M4aiuvEz/flWIsuG6l/uWc+yNgOq6npwNbCLrvMf0YwAgnkuxzjWIzm/73+wi306GhezxW7d72WlSyVS0j6MCB3uKFpdlIGyOb4zXBj0cz3lHxv5XmzOYtRTp4ZL42QuwiuMv+n+rVEpVbPUW2+qWdfHmrq6hxEGjrNYUUNi0NpUkgvu+lq43QqOHGKivmZSDoiD/FCu/OLgSez0iCNvM3V5+ym0uRIUC+9yCynEECJ0EYcNSpl2v+AUN0e1gIf8Y4HQlRulJktvXHG7w+CMfGjLTY5jHmwjbtiJS2WcINcuHhwikWMRZ005dpfgxHTpVOZ9SONlTqMDbJI0gjBV4sM/9AUCLicX4O8hWa8JN3C73pRyaRSNJBY+IUArvaKuYGXf9rEIG1Zf1V8lDJfaeBan/qQ/QoVzlyHfIFii0+tF2OLvvIH0DeNiqYBAHcQ03C4H2PE8mQZ/FjxapREz+HOkKiqak/CHORtOxK6xWdug9jtLisT3wZzJ4OeLIgRKffBuxQTi22udcIcNZIyAk2IIb8UEoyH89YmA2DK18xqKR5SfpKeYSfpR3Ll6n6hGZmD1Q+rAsh89D9nlZ/k+KyF6Q9IsBkBXxKO7TwMOp3b+Bgupi54MoosWQVIUy7VWriR/5nqoql+MvAYZMWODLGTbBiUEyY6c2XiBNsDapGpvgtNDUwTY40V/F8tHayMgopWfANqMR39UtY35leqwgeHKiEi6ptepQEwc+FLEglulCJD7IP0HkKuvrfrHAO/3R01yzl1377IPU7w+mHlNLq5OH0y//bNucwsmfJgeC+hVi5D1vnOXi/L5V242BNT7+5e8OasP6cSGgbZE6mcuoplOt9t/lLy95MAQ531X7XpHH2FSenm32dOxqtjaa59vg6+JXJ9WPCi9YCO/ley2P78lIXLunev/LsytsA+tgnqs3+X0FdrpCSgoRlSEGWreGPuZWyC1T6afDWr55vLLVDWy8vUH4KBz8emeSZf3ePOEgT5xkf7x8qKEhcKZlN6SZ1OMBiNnaUrFcEQ0IQ6JEEWV+KGhiNgW67AHb9u4VdL9jIeIzBycrOgHHL/Uoi5isyBFTiZfgOiyE2hm6LZhhp3c1Zfhx8pY9aADdek5/3BCoKQLFJUUvpvzSxQR5Dg7uFfz8sJT7xDPhzA08NY4Elf54vqQklHpIjH0aqhXRGo+pTN2JXqQ4yY1A71CqYyNf2gFjiHK2UTeZNkDIqO+NBrVhC1z3Nz1r19m+yXND5CMXF4rSAZvgkik4hMVKIpJMvqf4B15Gyfu6+HtVjzx5VxYi8k34UFx6htZLWyP+TBTpKE4fw9FjENuDhAz5+cWD1qHu1EgKcot1PXAA/ra0rRC45vfOLhKMHEEW2cKGkGePHrjO8/mFSg/1Qun3VqE+4sgDjy1DOZDqNyOXcbBYNeDs2a9TsdZyEW12G0pRUpU7P4/uFGaxthhcw6Wr8zoI+LGlv6hezPYSxU/lF/RoXIs2gbtAymd+h2nvgkCmcwPTKE0UDRKS7KYpKRzaBvkcF1tgzqWx5GgsK5YbFxSELE1UlHGF7Swuw9F3bMFlRFL4s3XkYvGldlOpLhBZmlRMLE75Int5mGBpN9LGlM648dcDkAF3FDf6nRuwodQVsuWERalwqf7bZFiii3tVvCIkrdVArQPhfCCUzAhEny/LD2BjuBgCs3jzlaHsKafQGUEojtdBCRj689NrIQXIirlgdKvy4/fUvncuTgIriaKHttxLJxVO3t3tyand+QABhBV0nrdpqf3X2BpuxM2STkfSs6vN5/DWRciFSgN0JwbharnLnw3cHuFaUaQQyqUfW6vwEZbmGNBjcz2DdoNB0GzO+z+nxXu5paUmPZPNLXqzisOK2dxSPzLvqeYWzQTUWfuatxKXIsQZ8+yihU6QGSS/ts6d/gaxR9RTkp/1TKjPKELcgSmYiCB11kbG8SX//K5DhsweeqOikGhN8iL4YkEwqyvcBRajrKQlXx4Os7qIEiGOjXe0zwMcolMkVUEJb9UK7pwlCghsm67iwYH0BlOVVl8rM8fw2IOJHzThMXaoS5wUjbS9NebjVM74Xf6icVI3kyRCuaOBIC5oDEAGV0bCbfdhjF+SKSXAVE36EPeIW+h8QGyuqvvzbRXl4P+TmSrllVI23TEu+WDqlGWNWicVY0tgef+W8+oKhpHs4+FIHgXhl0e//K7Wi+Qx8jL5X+rx1aok61hQ6cBc6qK3z2ttJEtl8gcaNIZuWfm11oIKzV0QlyicTQJNhq99CJ/HmT+fb+4RAtZG31bVZhmx70tfq5U9+Pa2EGa6u+1zwweXahoXENsDKbA51lyNpTRCypstFlUG1LJqio3sEpGKCr1bV0z5Sjav3foLACerjlpeM/rjNPQC25TrDUAjID2bJAWWHiEA0bjO0XO3PH6eF04ylWH7VvHks1GUooy+B6IdtnRvzwCv2ehSkj9xD9Lpu4//T5rla6Cm0KEJY5g6/Pui85vDES0MwYtvYJIXMD9Z7TyAttCslWomP6/ly76oaqN5pJgUpk2ipHOSm3IU8JrZHUhkkPG5Apg1r7j/nz0OKK79j+BPAZPFO4xl0pfy9w4qxSrwEl4ZyXG2/81E2FzHAfAeRHYvV6BQdJvzc5VOG/YVfopB0sU1TYzh+BuEuobmN84HaHyrWdv6SKzi7+fiN/pWEgIcaQ7dnIef24dcGQX/Wen3t9g/ngMlWjp3lmOmmJOlvYi0jnwcZUR8LbMrncswNQamy1xW5dH7+ehhfOSlfU9E4tvj2wGr0Obosw3K46Us7PtMPCDbkKvnClQucIyOyWE6qrhqDIwfzwP2KPr+8J+rjvdEdEKKGPycdvOg6/wctGeTw0KoWybnWFM7KkHiUULCIOV2JW4oWcLPVPcpNJkdmBm5Wns1B88PQdA4pt8tzjHmTN0jwI9MWGOFC/VkKsGqEDedlc6mJlL74Ax/3Y6EWKLsNmb9EXfAKc+To6gEHjVoY1FucT+1NP8rRWjpTwgEA2G1cSEUTUi8unaaXVhauaNYg6AXpteS6ksYPfKfLcnFOAfksUOHqp+5ffkK9SV2aM//fCk/9jJE/GUh2LTo8G6Z8jtahQz8azgvfGSbSFq44XBK/RJ8nmn8"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NEP-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000019 --key-hex <256-hex-char-NEP-2026-key>

# Or unlock all NEP-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NEP-2026 --key-hex <256-hex-char-NEP-2026-key> --write
```
