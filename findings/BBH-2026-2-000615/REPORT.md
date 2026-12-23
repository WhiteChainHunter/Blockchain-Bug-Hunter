# [BBH-2026-2-000615] S2 Medium — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000615` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [tari-project/tari](https://github.com/tari-project/tari) |
| **Pinned Commit** | `170ffc80a41e3bc42d4e92decec1776107c03fb4` (`v6.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3hxv-4359-mvwj](https://github.com/tari-project/tari/security/advisories/GHSA-3hxv-4359-mvwj)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TARI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b791e7a6aa8ee611ca59684b87c5fd6dc7db1b93b142c6ec125cf37f1bd17100` |
| **Plaintext Size** | `5266` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000615",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5266,
  "plaintext_sha256": "b791e7a6aa8ee611ca59684b87c5fd6dc7db1b93b142c6ec125cf37f1bd17100",
  "salt_hex": "b1e4664089ff374b5a4d12dd479738235af1889fd85eb0fada447fa36f9c4f97",
  "nonce_hex": "ec3e6908cceef7e5d9e4d6d5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000615|2027-06-23T00:00:00Z|b791e7a6aa8ee611ca59684b87c5fd6dc7db1b93b142c6ec125cf37f1bd17100",
  "ciphertext_b64": "G9SoKp6oQtyJ4VXzI62YWY369QMVZEHpHDJs0CRHaF4RFjd6dAZDl4wpk6hM2Az0OUvQ3rDJ03pnGWLoqmiKq0k6YKs4FThTXHa8emJgRKB8e+Scrz4Sqb26orXfa6mpwH76TF/Ze7bAj4ZVE85BgdkxtQajm19ulElFGqyFipMYA/lWjCjimYrwQeSvu5m4YDniDqFphVd6Wrf4XY6jEnvIv28xGOj838QxGLV0AXlMy7cT3EmsFuOQsHbs/YzwJkFQ9+zJipYdLhHSbfK6nZNzl6MkM23bkAruLAY8+WqYd5NQTF64JcUV2lYcf4A7YBG67alwJ53N5AlGQ+QLkwEqSoGNNvITTOZHFTlTislxkvYwBNqgQDDVs0rxDEudQ24pPZPRVfavfVGG8Qcz4qNGuU3jCVjQ5zUBhhVi+8vgHsqjMAkLK6p0ZJdoW9PuPCzEqTQxlQqtbVQWqc/TNz+wofw7Fy4hlQRNCBR1QUjUwXM++vKppxxTN3qwlVkghgswztQJubMVA1bomSg8xOB2JgkWM6cqwww4Z8BdIxwOFZmYuDjypgkQUj6EOrqTYYRTdvLuzTJ30UYMhPmbym1kHocWZH2YAYp34CLbh5fpi7OZofz0xELAgbwTk8XAhstusqoEOmrmATx80GKbJEZ0iaB5Cn3nAueveT77rSe+USG7CMhrk+U8AtQB4byqLZWSWkzEof7Y65vhNAlD6VlfFHwsnLl9p0KKbT/Tb523WaDUJv50UN/wHUO9rpQPM3oy2pygBsPean3SWzyONBcy4pmicMj482lGj8DB43eRL7s7q9q4NACluXCQQDUmh7nLw34FDqx+76lxQ7yQ0SHjOuPoAbTsOeTyTqtyqyWlh3kT9BrFzgOwsAr82KRDgH2MCxyPLk5+CkC4yJ4t1+fKmkvCevLRAYQjbMwyRuavuTEnJf2NidX7lDaspoNqgS6O+4IiBqvzp8Af5KahZBdL0qCZffefyoZ1jtqsNFXHB97/dSHh9KbPa+i7CPMFZ/EpGTa9Uw4z12UoAPPZ5ZN+W2F+Ws16X9f1R0NQwfPobiRP/RYtGVadji6YGebndsUyqhdcwWbSZ6vLd9NZdLlak6w7HlwTapkDlwp6ofMpJjo0OCCKE+VrJRrqxRPrAki3754pur0rrR0k4qiblaq2aOHUgZFdEb7F+n7F+SUnm4wRutpgRnrV9vKktRZOqU8QkH8ev+Ns8WHUsxRs1xLqcQOvauLrKy9zKoUHDJdPJ3g+olDkNEmM9sLYxOoNgpAJF/hRIeU2TJhOhFa3gy9oOs6AIhSWhKh8nEf841tYOQOUJk+REt9bMaHgXphBbJwgkGXyIMc5jT5W+E6zfpW2YpE83W1puTUlT9rGh/13Pu5HAOqgybJPNPmX/aHbG2veodXqmRa5L+l9yTUbWODmX7B/3cd651cw2dQ3k5C/rhic1a1C97IcWNXlfm2PDojIC+YXU3BEquOZJ2vPT0npjBl+eBaBho/Q4Q8ivdiyMsdQaJdYvtwG4cXNQcJOUyIufqNU7j7rRwsqJ1lC7/0TBKropkDXyktRsgpHGJHAXEzybKy+0aem4bq/Af89wZ/zEtSdzNv6z3QF1uLo42Ccg1hrZlNIS/lz8OFpkxyeUsDp7lShr94shiPISW4ScmnNrl8cQlZHnzL4O79ETduIcj4n3QgvQqPigrrvGIPSNGljZCZt3MTSyu5fY6WV4olCtUtap6O0/vnxdoAtK/9bTpkbB+ODDACxmsNkFEIvLru0xT58mb0l1H25tGmWHGnAZoQ0FhrdACV8i1Mm4FXdcp4RJ64grW1dJXUucpUya4zRV+gSjxdJteBoIY2CbJeA80zrN8dmDwiTh1APkfL0yJpQ5lvQb5l6VT5wyMfT+UauiznoBEEBNeoMwfUGUPf5x8wIBs/D1oT1O33OMvI1FbRfEzTPqKs8OUzYVY3HVbIwd/Cfpij2xSSS7YQ7X7/up7mnFtlfH0Voe++xSl2ZGhHeD7SqkMLmIR4qZeWZie8+mQ/K4sCtWo0pbsm+ClFmIQLOrNr3RLCeUK8FLE4AFMpsf5VOkfi2OWSOCP5cbFP3WsiRNOjiEQ0sjd5DUv5YI69dyBtbm+tU7nTbs6YqWXa40kmxBjc3jHuUTZD5VvtPWd1l45MMLewIFLDQCCAFp5fCvHdPwxChVJBSwMbyB8PFrdguf598K1QM2uy601U/UdrcfY47fWGU0YImAfaVmL4m2EFG1D1df6MwzBD8LHNkeUbmfsPmgTyBdMQhajuSBpi+eS+kkeYDSwcla7k++vM/nOlKzjawTqAFTqI4tqyyu2AJyuBCYbqxw7rsTsgdgao59Z6Seyw14Z7pAgwjat9Zxz8/Y4LXrpegOPXuIU9INpmdDoE+mGqO5iE6D1pZh4APr5Cd3D78UdFkBO2ltpVh74RQrS32Pu3t2rGsUQ3LdFlGgeRf2ToE5BdXIjJQfD6s/fhaLHsxDSVJwezcgPLwaJzsZud3iEIXkoYRNNjsRs1yHxCVdyKdt89hE0CF3tqteCuFjAKE3gYqKMFMUtEz80wMEYuyhNxtSLeg1qNj0jaD9jXfNIXIRXrePLQYQZ+M7GfjrW/mTiz/PfKsVAyTFM3qqlD14RikObGcAdQDXmuCMg/i+/0Ehy6krB9NIi5v7tnWsKzDt+IcxzjC7evueXDkD2qsYKNlD/xMLRjGlujPZ2FfQscm9D91QeWwJTCP4ifv0N+emPkgZpsYX9cI6yFfLARr9eH+w4GqWp+fwMzstjABm3f5Q6Iwotwpda3pbUol6WTziZcWDVCiBZQkX6MfiXYgsmylC4jRFr8jqpka0HcNMe3E7dbNAs4L0c6cGHujZy+RC8WUb3umAO8WjNt1Ygy+bfgTYq9Hsmm/tvIinxJpR00NSImHTPK4ez4jeAjxiXepxOdDZnfp+d4w64cOBvqTjGnw8sRJ62+rjsjdU+NoMDJs+qvxB0C1cDhrIJk2W5Pobnom9+ZA0hH4BKIlXLYLXq+jtGWJebd2o8OzZmz1TULXEB0hY1VYy9cBVMhCrc8jE0dH/APZuLazznCTardhzNCkgyeUudoBbVrUxXqym/CgQthZK/IxYBMoNTsGdVjyHePmexoZM4dwJl/K/2oexaBwd/pf7azKQt113Jc/0/vCcHJ1eTyedvwO3HK2DhLM0YBOXYmNuyHyQcVQLq39dbMMStajGm7dU5IIIiDK+S2agry/ECNIE4KE7U+ZaMN8ioYuUUp6bgrn60EQranm/3qmRqgNn8SIvtwJPm1MDpObAdkudC2gilLEcvWW0yKxn3EPYunCtFknqDYhGJcdHUaHl31+A8jRW9EGWZ/B5fm7+PT3NGd8Dmw6szV2kOC5HqlfJrYAKS1CdEBCeG3+ELv4I4eXeSc2OlqMxYEmB/5RhwK+xXb7oxkKo1dR9a2FJ4l6lvzxuuJ0XvDax0H631izxiKOzYM5XB/gYq6GpWpJBo+U6X0CvlAGvsDE7fmP+oRJGW7hGLGLVo0CiNKDKQt43p3wsysfWYzck6U8nPiPZu8fsGdUjbTpg+Fgn0rQze6WCbzjuqLBViGekUSqoBJL1h7WzvvJtWmw3uJcTGEAH3PaTVKgUAOZHR/A/JYdPyeYoRk4t2JNWhQMuKGYBg8LeT7xBpwtqJeOmAaTwLYtKTMryYsTV42L6uscC7q/pCyJX0Ty0hvEwatwuliW1YvVgO8zupwEi3j6NEp0S6NJj4lhY89Vlh/AXFlxq+chwENJ3v79+4+C+zHswOs3abRBhIKS4U9s+spXJgXZ1gB6QuQHlHmqLXXW1q65H3nUXb1n0qgrF+6QWcn349/d9hWwHWTDNWbOHTAsGYQLIo+W8Z0jJHPBBswiNN1r1YtB/5Od+WaBEktF7mrXdtcZACYebf3+tE/u3Qhg3/Ft4NjB2Lxomo8JVFppvzH2DvJyTiZv5LZCh9xAgj4Eu9A1Gcfk07Y/Mz3X5k8vVcppe/2OI1rdDAOpyOyWwHLlDiAH8Y2y/O6aVbf9BeuYNrsT+WP1+LFm0aTm8s1dSwXzh5z3CFGoKyqO71AMRPsLAkN2RVTsoHxTeGhzFQV2ge+juqu1iFmiUyq9lMwmADq0VQvzKFm7uiWhIYCPSvE8uk6kfbAfCa52hjlm0lBhXuFC/qel+bG+ZmZV8EbtxcNQvAMcjaNJAzHrELbza+YlGmDwyVrrOf3tFbwBZAdPjJwuuCEMy1Eiz8OJnnptL3tH5T+TWM9g2SCWkRVTrwyhdi4jA3aQ2wrDLqBto/X4KNvhoovSJQs6B4AZkvOJUGAHLqU7BsNevJRD4RC67J8FR8o8RZPxX3BtAdVze8n8MzjAZcRlF0+hQaxt47v59YLgfvDNuARfAETjazy6daPZZt1CSeqVc7+lgVowRW/cCQeMBy3Y03dHXqdKVJXThBuxQWvB43XAeLc8LayZ1XK0oQnp3ENKD4SSXkoRfw+82kBYu05af/IZ0T2nKS6s7kKKje6McV5FFcoQiGTMZicFtcMeqzpW+JWVK7/YaczOqf0mcIzFivW5igpxZG4JZKvK7gKQQwutBPYAcxqcym5uL1AC1h9YVr0bJXcCBu9eXJI2JJWya7mwUN0UfqBHLJqhXuNC02JEfJrSXV6M5TUCIrD7mSEcBjct93GtPkeuLbo3G2pT/YaEyZXIiVqELMFQXsy6VsRGGgMLAaM8ijhbugZOZv0BprGiA3F0qCn+z1KnSvSgVnqP5wq8L6X8DItGuIytYLRf/dN/RNJlzGVkxiPmihVJ+j7VKMXtreuOF8E31TmWwnd7muuFf7XvUG+YumxZSRtOI8/Mv5ju8KYOHvLP53PNle8MEl26lF1qrAwzH2mUANzCMP3ZZz4O41aaFic1EnTKV87NzIBTILQZ7gqJallLEbU+XAJLyfiyMeNHe73yBVEmD/Er+AGnU55UrZi0kuEFdk54N3TDldrMMMGXNA2cEhPqH1n9Cx6mWHdSVquMj6BakGq+ZQ5IWaCmKPXbxWMpCSznbcKZrJdrInvwEgJnmvv85EhfILvdfmc1LM/1ElGJfJjqn8iLrYH0ArgMAaG90ZKuOUbSZ8z5mYQw7Uc31U/sSr57zFB5p97yDc2hzgBfQJSqFgoxQoaMNKDfqToA2ZmGdh15kw8swaLd7ohHtNkXreqGyopuZlbHl/p8v3UFjrN9BM1MASQz1sULSOPpFxvx+i+hdCv2ODfUn40k5GKCiqqSIHhSw6rO/EyKcSWX5b1w0CP45OgZf5h2Rdj/79kgkVNZ1qUYDVN+jPMxC7ziS10pHykfV8hjYMuNtUtiTZLCR4hAyCCNrpoP9jFU1GcAvU7WFNBx5ndRixzDtzzzHYg1hHFWu1pFxDhcmg77D/oJWlWTwWWCqeQLYo8I3FMJs7GRNIji6F5T5LXnS96HrU8OyIlyAVF94SsO+7yHTP4fddpz+mfiRTBJUw2uyV4+HfflbG+L1q5doASmmAlsP5ZVPBILCSwCfvf4ILHnzFuK1gREzMwNuErNgeEdKFvg1Os3UZHs5XSvQd1I3uj5zBZqMlKzmWg2De34GVTQLpHHPIhaFxEqI6ZbYxissHlJnIaFZzx4nEj4LN5TrhuEwzCyVm6UmI/8SVf+tkE8yx4pKm6S+Bib6NaDpWZ0wabd0wk+7NAj8gG2qw1Urh/eCQysSZtzwWIFsE14VUbb1fFuLPb1FCtzcWNn2i9Maeo5CMVvNK+Dbpdk9sqgX0NINdCxgXfH0l5p4KvIF8Az1qljIlRw8DuHZM1zy4oAKDLivGKLdrrLXHVM4L9gB5DSVZcKw9M3snDovDB/btBbLpvf3Zoq01FIHBWkycdq8hNWSukiUbcmynOz7AeUPWMEiuidUd0+VYtpJQpYoH7m/yBwbs7SipKOt2bL+XN64BOJOj35jiV62wb9O4Oi0f5aicMAJmOCxIwnLq5+8Let24CT7zB5M4xKoz4ygXd5TzMHlPBHe+rOfW6VSMGsAAHO3fYa+GG8m40euCWkGsAW9fsxSxucafWWEvmyUkmD3lwiGe9ExjzTYbQlKZVglijTjKA10DmT8Mfscor5Vg+C0WZpNsyZZm7PvAtPtEimQIsDPXPAJjwBOkHQ/XoKel0zpbS2bfoJnmFlM0JfdpYxiJoa2a/CJApsr8THxbXzkONOcycTM9v2Mml6Zs8lrTTO42Rl4r8OKk/KhSNNkvKopEjeW6OVG8sNmEYyC9HwRCcpixeqRyjICuIwQYeuHbhYpF9O5uUwwLbvlj1qNoH7Mkzvb0QG40XAZ/+eQUmg+QQmvS9wCaxCntwRd4AsTSI4JDuGIlLYD8alv8Qyvue/JnToilk8yRLI+AYjc24B89PwHl5jE4l2VoFYPFawcOXUScHrIUfgMsa+s+4u4lzLA5MjmJ9mNnZ2DCE+zjhWEoXUWisMv7ztCTaf7YcXYTesTLuyRqHXQGJ4KcD3uswMbMRgWBSchveIZPVmqC6ks1ZBqFhXmoZuLF+4ARw8+ftGgatIo82uRJcMf4nMlNQ3wY1EzsQydzbqwtlUWW9eBK9MILfKJThRnnEI1zD4Hp36slvVyLMhtoaxKxyfBGbpHwJbeAMW00VXIlB/U3VkDStywkT5AHba5blzqAierXO48+9MaUk6v1dwpsK5rT9fNlFrrvIsih9ptOcduUo2OUu53ExjveWC+DE4CfMFC8SZg1y4ReNaHyaa462M5Xwwtr2HVYWM4A6skhS1ZYC6PMhMy+1Z5NCw6Nx5M6SZUZCONnjToABfq8gjwWnZ1LyiVhY7DhxknXUAIUE9LVJaSeg8PG1TDDoBdxAL+A9BAnlfN/3foaEqaB2KJN8hNf5ONpg50wXYhElo0nJTDspDo4pzOrD+yKTripHalJtNkeTN5u3CV7kL7wa2S6Xn9rE6wUk5wmzomuESUjE03r0kZCm2E2nIjuNBRn5/u/zIVsof0T6v3PDklLCWeJKJsKZW8oYswnnbzca0GsA4z5HDh2ibrFAbCnCYntjpALzjO2w="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000615 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```
