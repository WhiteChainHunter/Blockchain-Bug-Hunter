# [BBH-2026-1-000451] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000451` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3r75-g96q-v48f](https://github.com/Conflux-Chain/conflux-rust/security/advisories/GHSA-3r75-g96q-v48f)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CFX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e52a338ee3b3e5d2711cc72267fc7bff3cdf4940fe8d61b316ce00547eb0ed86` |
| **Plaintext Size** | `4381` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000451",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4381,
  "plaintext_sha256": "e52a338ee3b3e5d2711cc72267fc7bff3cdf4940fe8d61b316ce00547eb0ed86",
  "salt_hex": "32b2cb03637b1ecf9f37533ce04860289d950141d43266cfbd9f51a0e4c51258",
  "nonce_hex": "baf248d98cff20357bdd5dc0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000451|2027-06-23T00:00:00Z|e52a338ee3b3e5d2711cc72267fc7bff3cdf4940fe8d61b316ce00547eb0ed86",
  "ciphertext_b64": "bjEKH6RfrDPGHXvAZ4XAhAAIF9OmfRXvM0wWE3CRg9T1zh+GPrxLYNI5Vjg8E2Tuzq9mjB8GMmop98fFrVCj4CO+vv7e1phyc0tLAsYdqQ2xCdkTf+2j3v4Z5foVFlaqO62W6obLN/PijWKKwn3VXpSZA28IphpHpcMPzBTCn4LoMCQ5UXWZ0Oo0+Jf4cQctEkZkBsR6grT7VQfgOPobKu7A2OP6kRAEH6hygBYNqLsiZ7KRLy/AX+hPBnrdKD41SWq9Sne5ZO+dxZUB5Qzt8LkbEA3MdviR6kphiWLtMS1oFVTIhwYSTthIkjkBaYqfT4DDM/i/lbn/D4Nivu+ZxtHZ9Q00p9cHsSuEoGil5JhvFxSZB413dzqaIYV53We+tYy/AUC8ttABC+p0oVbiF8cioSoCNKb5v2BxalbZM+6qTMfX3klFBqYXx3lSaET6beXIsGAbcJS0hcKmrSz4Q+f59HsFV9bGalaSXQRu0bHLXiQhhC8LnL5WZJ2y9vL6u2cH0/22qtrzaf6x1yy1ZO2YB0j0liuAhLTXmhwDSctLpijWMX7/laaThrZSzLWr/D6WuhDcVYLhlYkA+jZR29B3BAeBDhNpa76cp6HTIOQTdlr/2ICy0P8IUMGceCpwLVDVBi2IDtqa/7pph6p7FWIwVjg41xXcQpSD01V/uXbtNKApUGJmJ2TiJHjsm6srtFBw/r3b8RCugC+7gtN7c6s3O7+plLrIxFls0W2MST7lVdpLpmA/mT4HQKK4gQSP8eODf2tfLTQDg6v6jy2aOz7ELUpRiev7sp5ZCDnPevw0WedTmIIM9NaY4IxgNBdpDUYXv/U52Y9io8lc+/enOBIbb75Wm75F1JB8ec6uY47gNzgOeSftNOsP1mol+HHVRujQx7Paq26QJdMuwGbLpzJrZWwu9R2zGvechPFAsyUVahtemAV2vyeTa+OEfxqF5dQ/qPvfyZFR/e51MaNE17epZ9RKFY7839Tw/iVhlEJUdRrw02iell19iYz9xnMcyuUE9UYl7cgd5EyWxdMNGyEGmN9vi3Sjnpa0aZt0ZzXS9XLChfnaN1NlOBpOi8fa5vOnpL4gsIWb1bu5opsk6lFEgLQof1Gr2b5WxlikcO0Q6QINOYFJTPsAuk4dRpqRvEEvOVoHIivc84klmVmBkLf5hVeUEl4WrTzA0bIt7Z22UWKWtYusuOrN4HnDENeY4QrmBMyj7QCGZBDaIcWrPhsQVx1FY2ymOYZLwPDffxaPbLns6U0nxYM+vE+b7dyzqjoF+q6sSh5HzkzQzcS9VuLzahSbfOpuEIY2JeqanXlvrAg5IKjoqT6i9c9N7YGcN2JxNRIh8bEKE4JZXteZI+Vb6sf2l85gKqdE9zMtdU/SkNUuHTJ++qqXGmKxReZnr3JF5WKBrwz12gOPALPHZslhHk0Ror0Hcl5PoNswGDRTI/ft3PeyJJw4nIcHvYGK5rjQ7Ph8G5/gT6l7OVLQNjS0z1RjUQdCPleBCXsS5i8zISW9zzNdS3nwVzSlTJvG4d6cTtK3QKkHCw8+/j2kqgaLrKcIJHRrPpeAgD3Tz/K3JV9/d4VR+nuTqH1KoQoKV65MvJPDOqq7smmN6FSA1wupizneQhoWFL6UV17ODVZ0/pZNyURpKd02K13VHGn9ulcYtjyaz6JHpseu32fN+70kuik+7PcTExRv9c0TyLtN/3BzJbIeubvu3Str5JEMD6nwRLmfB5Ts5hzrE7O/qT3i50nNntodVacp0/luMkEB07KUAWoTStvXyaDg2WgUrMLP899+xY1Y6dB8kBBi9FY0M8cDLh+MyPIHpHq1qNJs3iuc99UD06zPiWC8R/hFNwzsYvxrQlS7P14JdABdHSELTZf0oRLXiDi67xaVht7qDwNcWpWR7kRhdsTAmIGw8DeYHegqCsZf9WgtJOEprI/E9M4wTnwD+IddXnAYaFLUpLa1jvLL2YeTp/sXXgL96DESZoH1l+JoMFiXZTC7R478SLwi0oeCl0uzi2fJBdsIUeHmqPIO1FJAn/CMPEVGjjSrPa8UXpqoMxe6dLcn6afAlNmq9tLe2cQYs9qRx0I0ewJQyT1+s3uia1POx4v2f+87Xmco1eYK/Vpfsp15/O3hTyz+JvofQyscyA2lOtIGF/rFHAuxNAZAP839aaKrB1hsaEP1zo4pR1ZyqPSANhUjdtWCQ73nB2Bbl286xeGbpWClFLtaF/FEvja+o7zY/cqpifHgZBF4mo9H4m5bRJIqugkkeahp3z1Fsf6kJ9ZS+G6LjgIFnfgNCnpk53mDi7kGIyXNTgjCaC4lBgZl0mSGpDFL5pBIUWWNIh5KHYYx1kqTeZ2O85TtDtQHRPiOQQNQhXCEo3yoiVM0tGOizbVZghle1Yuz8wN6iae6q0B/uXJTX+T4DrSfrkDw+Iqg5sMM1qbuxoWbJMeBSFD5A3Da6wvxmI0uNdJWN+ItB/bgoFWMhgMZ9mXW6OAav7URX3f078HaqFYZiRmYxvatlqT4EBBFzlNzSuLGOVhSp0eD18js1JTQF5XFZUVtU2HiNSX9uu4QHvld1p5KWsrYceT6yX4g7NRmmkwGAFJ3+EF5WKM7oS6PN2hN0M7fwu4rGGEAmusuP3Dk4PMhL5WWOuhhe6wvgo6iinRaLxQkJw7AsCDku29yKAFFklV3PW/Qgp5mmBd1+hpsaonzNkXlhnMrKjKyK72eLa1FOS9uhgc+2irdjV7E9t0eiGcWLCVbIrKvIvpKbY6bYGn5easZWnoQLkIQTTBPcRyZxGB9L+1yzqsB0N4BdJ4rvs0cLbBmF9RTyG/ODAAO4PcPENcDz4fiGd7gE6wDo2QmPVtJrsgLeI1B54bMH0pU1CrW/f6O3WORNVg8bum1W+rFr+ZXK2bNUxIMKUesga0UwQMoVJ2VRwGFj5l499XWNrrUNY9FOJqOJ5+Ksko3Zg6Kw9msF0yebDhhKbzDvxLnPZGHsu4LcMhFYhgPchTjRcK/U1smX9lCNKHlShFg/d83GWAuV1euteHnsIFQhwjGzGcPzeY9btLQFXL7kfZ2VObpCYuZCbDzQJCr4cje77BWdjJ96tFzvx6R/jO0BNe9Vyzs3brAxzrfZtvtmPJGwskWAipdhUvUIk6mtLIo7KIoNf0ayye9pSclsuBv24ZZphnW7EX4Tdf6wDfdh+VfNDV7kKetLpG8M5ZbNFieWXYddIUhjYnyuk38j0EqHc6cxY/Ay+3nwg5DQdpAXkvwc0RdyuAtBfgbyUr1ckJkBER4HSRiE7Hd2WQWuUtVaXY/ZM9MFY4nsq8KVArXRbM+4dVez//uVJqmagKxyd4OVgguIzutf0qDw76nvTPBImaFf6oKVpnyeClOqP9M3lkNi0tTGFLjODzYdkrUKWINNU32bq1bhB9e6FbveM43BmrNfg2tz0dd/qpmvjfzCBAU6e//qpO1WRToB3C52pS4SzbOVDJ+ip78ucC2zo/LLtSifF4y3oElVBq/o8kg4BUUQ2WzXbPpGMG0Pfho0f48kkc+r5i3IDru3o+jKMceGZeblHnAisFySt4Q7l1WfS2WZB8O6Ui7OajdGhVaAY6SfxzxHBR+b4EPXp3S7HLq+HC7mfGkQCGs4mQQI07w9B0YuI9w1Tby+sCDS1aLSWBxgZwte0MQiPdCIEdsDY8AxHlLzDfEPk2wkAo0WeoFbeayfzuoWbgrCveGlWYQ4QlcY2fYmy/cKpoijuSGL38EvCp2XTPTyv0b6ROY6InuMVhtrV1q36yYyjlmBKA3sQeNJvaPG5xrHKlk25e9RUVV2xibkuC1ZE1WaR4ow4Nf7zTIA1v2WRqQlEDBplyFM594W4jEvOZiSot3ml0zHeeEbqevWKtQpf7WJSrHBiIFm54uHOa07XpzWoGIztUO3BkrnhiNgxaRmjjM4CrDjRBrR7P1Omwfxt6eEKX3GZDkfEe3aQt+cEIc1Dw6yQOq1m63AL3wP+75hrHNFYyVreg6V6qqqEM/5TdSeHzMDzaez1yrAmTXgUPBt8niLDF8bEhZUe1NuhnJPSb6xz42kYlsRrN52FhxVmO4LHsfgeSn/0+/0K+kOu3aZ+/nbw5OBZzS+C2zW8UngRXSr/cCYgAjxOpNZCqgqAZTxJ3MdnvO25d/6vy3h4V/h14Y+Ewb+koCxxHPrrVXcxo1qMBy11JgHRCh9cfcjQ9uQFT5cP3OnHXUkA3ko0l7vLmIAkCv3dbuek9XkxdXMGEaz6qVswDAl0dSnzCYNHxpsG7W6/GZJsdqb+UYjAPR+5vKoU9C9YCWxf2PMPqA/Vf+hv/iuo2TezNBHuSm1rgcVQBkaX+GGUsBfhAHzfu/UMpJo+Ns+3iGp4c+2RJGh1ZMORBswkvHiNeq+xl+uWxJ2xcB87C3LTelkvfSffbo9gdcqx13oyA/0VWfXC+IOWgdY6hXL6++2UTb6Jqql6iIHsrwAllHk6i8/T1R4CfGe3oGX8yT2YjUtTqXV2DIkWk0Jebh+z533kry0oisVaDpqKuRO5UDyaI75hvYjMLleMMNKvEwi8KBP0Y3ZWI+tU3yXWsJQeWShDUh873aoj+fL4KAF+3+Do7zarXm6p+weiBaqrBz/wN1byKTl84vJoAEByUlVSBcaQwbSiyUd68Nhebr3UE/wXBh4931yVKiWTvujbyvJi6k/LkvezjDjs98i4dUf4MgjWgrvhzzMtxp00zZUfr/1DV+udiL7yCQVxNL0Je9ez63GhbdlA5aDxTc2OLZLzbwrBafydXDj72kqMaaC9hrZ+0+OuLrnkXyXG57iyttge7+0ZcFhTqumtNjALdwTmJpV88eJHSRvOJVSmr6yEH4DdcWRxBi9wHMJR5E+zDSGygvD58VZjyUf9G5zHZFWgVu5tCmJwEOR6/TT8gaflw10qKmCbw9h0G50TYYFuW3WejovV29znvht5fVnRhP88aTxuy2mHtKybK3UryxtQveBFfidOn4D1OIqy9GsPjBs8PC8J2t5yc+X0potGEWZ7E2XnuOOqGtCBW5EpGRjlphuuKynX7x1Ef/UL1S7VUlCuHyg/jLWUNHZerJHgKwMxy4gnXgxXGKjjARa4XdVc75+oZui+RXRu/32GNgCLbVmsIcRWSYcNCpVTvVhcdE1Wb6a6zERjoYMIDx+xEjJKfKDdTAXhibSChLCIPqHEwO+qX5lgbzZ5erwC8AaTYvmEdUykSQR45N3UeMrC7lKgeaPReCbCQQm7tXvXt0gtk6HYlx8HBZg87nwKrBah5IaExZnIE3ihcxSnIJXb3trv9DZhpPBlOw1AWdzuWID7n8PlOt3owmCqvnWHDrTpmnUyzrSBrnbBu59tXJ4281+1FmJVre5zXLA+vpAVZUhVRhkRL9U3KJ6/xGrPv7On6f1um/wDpumHqS6ZpICpO7yM/iT1vPZsH1fq/HdArljxvQfCyqwy3eDAePhZdDRaDWuKXjsLFp0NHba20ruXBkFFa7uoXLZ91Lpjej3XxYbLcEIXX5V6ktjA13R5wr5NzmW0/kvwBg4yTHYNQgFzmT4mcQm9CIQCGnQg4rcytzWPYU8UNFovDaNT8zxy0vBnFYZbHdS0aHUiuuFu5hMay+2yuxANkiLpisWlMl5GU5uzGaypOiihcMB1UfAgH6FO2l8TA5Vq3LzOWZlCZFUNc9Rbbwujrsu3muoD791bUIFwZ8ygYT7b0dI0+NanCLWrU5QOVVVkhMXSuikyiP9MP3YhDqBI62/+tCZ4nfYSIM0zI6BVLExZzzLpMhl/8PNlakeO6ebjOaIOcUK19/kuhcvAkAdO01qLrYfm+tNBAUDtalpae9/F6Hdarh9jY+SfBkvzzR/j+1VEs="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000451 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
