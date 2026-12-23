# [BBH-2026-2-000684] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000684` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f1568dc637faf395e05c0494ff149971c7e7504627fdb13d1a67627f688999c3` |
| **Plaintext Size** | `3989` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000684",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3989,
  "plaintext_sha256": "f1568dc637faf395e05c0494ff149971c7e7504627fdb13d1a67627f688999c3",
  "salt_hex": "856ee2c8c4375c8fcea09e827540ed12d523aa322b55ac5e8f9214555ab96c0c",
  "nonce_hex": "22f834eb567e079332b76311",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000684|2027-06-23T00:00:00Z|f1568dc637faf395e05c0494ff149971c7e7504627fdb13d1a67627f688999c3",
  "ciphertext_b64": "OhcDnPnqv2OFAVFi+th1iy+pGSCf6PIi3weT5RaUktP50+0A1dZRgUtiVLfHo+/FwWxhos2TYqcwKZKuiwfaxUvhctHXjwcdWMGLSpabb1+QCvWJ137K84ni1bCzuAwPyGTxkFR8p8A0yCz5k0mZQVlS4gc2mtJZhzu/Z/d3FBkuk+OEe31o9emVmJAilK+wQWndFxchryflQAh1D+NtZ2jUqSYERTMJs2VCkTAWKM/Sf5hCJqConC0lrvRPvwjaF2c8893GGz5S/dx1y4g8wqMYSfpmiHX/6FDkZz7QZYJNj2nhByNFbDyKzoEkvpHyf0yr9CjfYwVQaYXe7DbrgfcPBowd6gOvrl8AXuPi2CQJuc0r3k8aQDVtXjuQK4PK0IXViN/ELqwWkX5fe9taSThkMWz+wpecRWov4T5Ifprd3UaJ75WggN99iiyVHM5DiyYLoMVIRQS/6S34+yUuH0zTqIJvsHK0mRfmbAiEoQsQc0zy7HaOWBquuiuJa1RhsDB+ifRKPMA6Z5PWEXl5fZgFgpiR/t/uksfNN4hOC5Is321JQnDebQ0gjQiUSiUQHOJ3Xr/zW4RgwaRMLV56395KuXfEmjMml3v2eP5AxJkrJ7T6hFi3tRECMnN79Y48pNII8Lt+WaJI7RGt/bhQHnqvRYy2mKZErYBZF49kmWGSVuf6WiuvavPwlUSrgmMmJL/cgDrNxQ9v6I6IhYc/aMsNt6cfgu/F1+4tjEjYql0FGabCyWiPPitOcEQLF1aD4nR9kWn7/CazSy+2yPc+X1Fa6qfIWIwBx1dtssaPWPJV/VQCI7P6X3Q+1YqeFuPenJVcLZWunYvg99QwrQpWX1lXCl7ToLj66hv0uth2ql3u9YUGq5+Vpf8HkcTKq3v2/Z6sXUdAg11aeQreease6HA+Ikf/JlJSTkQatLT8vdO3A0lC2GO3hUDCaHGo1XdbEAyv5fvsJd5atgkb59Hsm/48S4c9nhdZoDzhNbrKmUyE5kElvL3934ZjY+2AI5ysITTq0wlc2+Gk+tl946mnWRUi2252RhAKwLp0knAI/IUWz1xvtZPeprIXUQ9McTfIRKjysRcYT6yII8FFJOh0Xn52YsiginnDuULAFYdJEXNvVnOsLUMhi6uxOn6DQtssusCkLiDmwv5gRpt5KBTgPhf1RvKvTskn2BdxuITvPXWn+ouhSE2iMulLr6GMx1lfR5orEFHqn704X5PH3BpKa05+6dpYohK56yYYiDP9zBPEgXiQCuBW0eOuRD89IBn/Hj8ZWZiOREDGu013FZYOL6uDxwSVku8GNFRVS38TcmSEElyIwe0+OueeqFcx7BNMYSxS7pT2RHZwHvoeuz3reT0KASpR1QFQo8CgqzAiTutFKYRQrr4YxZkr/PSr5v9z/DhaNmLzf9uw+UyIHgWJDUWjva6IUKW/3xZNPf5g8W3OwP/NlJoy4YjsiTH6ARWbZiJIk75+Q3wZLdQvU4ZHsw62VYmEIjVAPYjObe/VW/YhDZTNUiap8r7898bKv42D94b/eOGH51ONh2tc1w051LshrOBgckZ9YeRymnbHMVzS6eiPPrBHpBBDXrQZzE3GYoJMcV7fQCqaXijSaB3LlC3V93c5M6CI+JiIwu8E78Y1NMZeL0uz2CwzZ9ALNnnrMZ4UgHbUve/ltbyV71/c9ZjOu4s7Avq9qRQBbU+pk626icDJf4eg7NPHmC7MdvTRudfkJcfIDLy9nIWE8EtQBM0HKa5iKq5jf4op47ZZZ+74lfXEaK1VaCrdihcLsxUo2BXCIvI+oir5GQ8ktADK4Blpp4zatknviV+yL7RBMQMiY/L8sryLUoLv69nbkjhgCzlfqRgkjZaQWXRq3xL31ap7732r9jy+xCaSBTn9dN5nocO0CD38j6uU5n14LGRo7REeXnhOiHOsuATOuPrjkbjYfXMou251JNQnVczOsyvNhxr3ZNylyh/+HZKJpWfEx+yQbSZwyKZWOVzGdEx7DQJXBVm/USx9QYztM2yKh0oXRF9YAnYB/JkTAgIwY+WxXHuL/xKzECILrv2hVSL1T/wrJhUW2WFrRG3rpQN8M4ITBx4mxtd4siOyxSoWA1z4pKUHQpxjVHu5a0x0kxO7D96Ey+iHRoz147Y69rl88gL8NOP+9r2Wdm1Gh+lYK2F5UI81ehlBgGsXnA+bwH1Ua7xKiF2Zuk9f3UwiPiuqVvvi///xHp2gqW84jzDLYuLEojBGrJ8FDejW2V/jX/+oAa4qV6gpTYOYYZMll/qzUmNDprWpFjb8W6V3LXfTmhQoz6lHeSOlu8fuuP+4G6Skcab4saUwj5sbHtN3QsNMf5fddURrRktziCZ92O5DfaHd+92l3sjppOyjwyLSF5ISEEeiHXLzUYDyZgRAijYAUbieDViDUBXq0qjlx9Sy2EogMJtfCYFdox4/WSLxIUTZc8xcdGYB31Q3WTxwToZ2GEOVFumj/WtlXGA9EFEhJSMiR3vbM5olHfgtdMcquSyBVjW1d9pssZp5iajo1Tr2PEhDZnc1AA7gypjHOPeXLb2MeRkmWQrD3x72POgg4jd56mkOiKlb2hr99N47PxyTYm+E4rwM89YjZxZSsh3o3NovuEJZ9CX0gA2bi0Xdn56VknzByTBJT8re1Iu2xkdCQVjC/ywN6qSX8Bb6ej+2wMXytB69Svmt5VWrVGCMi9R4DEUgssIvN1XAClzIcO9kQ9D988qVrJZIVp8h8GTbYFHCSd6mhCUFFk/Pi8+8arl2oULQq/Y0yXsqbHRthzj18qMwDaqTEoOvc4B4xbOOIJc+D8UomVOq9478oqw5VTAz2G8w3v5Y4Zs15WbvubC6WUYcdyPkgvFlGmCRn9ZoUk8lNF9s7hr1+NyMp90KKqQYSaQ4rxqGLFfGwcqQVolwUbhtwrKxBD2IAA5AbisgvPR7+sLczjug1bBRm36uK2WHEG8UQfV5Wd8WE/lI92LHvEVE0qKtpHCkJl0pn59u6kfpZM0veFPx6tUxBoO2+MosykfmXxhO00Jo6ddv48lBk3h2NwUabtc5H8vsFl9LI1tRjfcfoiJ0+nxMeYCO0FOLDBGEmvw94LoLi8FHwSQzVWxQIfl71ykNpehYcAwLIaq6SKHEy0jM4b7/iltavXpMAuxb0DdQgpbUF8rNcVFapaB5nWiD6O13F3CppQ9xFMy50Jt5rhPxHlAn6Q7vMURT+QYO6F4BZdZwYh/b7e9r1hxDg6l9kZDkOiwJ2B0Q6OAKG1NTlIJHdsJsMT0RHOL2Tqu9XWouH32nWqqTEliezuRfikoI0b4MN52RO9Em9/UipootBjeG0g/uafn08OrOtrVYpQUzCCpC5oauKjEBc68Iwg8AUfs4WEb4PuIsOXpgrJC/47p1oT3bi0G5OgAgO3cr9TVW92HhfeLmrrEN8mPT5jTHsCzdXJ01P15OXyHxFaJRDpyUZyonSRLKU3TVQNwVbMihPFDqOvyg/pnI6rxtwTDBtTWHUGfSMceUpAz11muoujELRsbNs2pKO0HyWU5Ltb8Bb3SZ2IF03pCNxC9KEY4NyPBOymhEwgKcZkuQchHHq1rQwNF9+b3aB56BFFKNXlXcpxv6JAao0EOuXpuKEGW814jIWnbOp6gED0o5Ku9/Xz9dZiymOiHlHUFB0m0po9J1d+N9rOsfCn9bGuWbigtZR4kx9fyNugfH9Dj+6wYfAEj21bjoaT5xvRWWOSujktqBGr6/6M2E0jF7zbgI0R+LJm3HzenQXUiOuYbM+tBtLICgUEazW/phswzU5AVhu5rdmhe2b40/scxcL89qBkl3UByOVGF77SVxepVtJXwLDDp60SNyaALeUbrVOGlFXHUcQKbHfB14IsC74s2zN1b4BqONUb7K8q1d0X37Gw0yaKCqEclEHPOMmXyW6NSqWzt9SaGAIwR/HiAJSvHD6bSWGWbYPyxFITkYWAzChiyP3GWH57zP3V52afe/XGEEhtHvBM1dX+9KdgvukLKjGEoM8MdLMptTXrWOqmwXKmCBDUw69DrQpvhfy7uizXmUy4E0pgh2pLDeRa3gXJylHISBXgB8WKV/OyXTn5GgznFx3Dyuh31Uxk1XPaR0rCj5j8TR1o7OdbqW7SkVaCqXUrg/FFanWN2hJcWrweDu/1594isplXX1cRaMa+mkog0lt9SYZo/DP/Q9h6j0KGcmDoS1JopBa+56imBz8HpvVI3BmQjB2ZXuUiYl2wyFqqTaGhkfuoFCctGfjrY7mUe9ert/bJMlLPH1K7g/WKS1KSsAlnICYcp1aPAdkNCOscuRhUbxxLJhh3wzEopqZrjStJ8nmi3zgtnnkTM/pIWrJmOTK+p4a5UBUZfLTi41wpjY9oW20gd8LP2H6873JdNGb+ILnWXqpKrBpA3b+r2hBz2QXnCsKBkAC03CjBzw5aJBWTKmU5aoJFE4PaCyDS54v15DpEiY3s8N6Wx/qs+DA4muUI2nsv5HWYQJILW6t93xOtBBcSkUsnfA06onGZkCd8fVAYQxmy4vUpKtYgLib3VKit9gdNnpUY4BGUnzyrzNFDmm51xzEGupAYvvJYhnPhTsKluORBKPHeZFo0UlxCUcvpEbrjFWU/fzGGF7QtDiLx2w3EmaACx28nk1eiOm2CqMN4snMip+JaUtSAAGEsqPNvDjdPIPhF5DGWRJuRccwHc04fyM4mevLGa1ByZQtqrAN87CCMWhtwAqWYcd+hOAUh0Zhd0ahYAAiDdj8ye+WJ4MrEhtBMwSLYbpkn/YyTSQLHz/lZyajTM+JZ2Y3/eIowOyG5QCk2pCEV6d80O/YzcphQh0FkgSaxkx52J+eZzsVopY2DV0RGN0btyKgUSDZPzZ1Vo9JIFm0KrWNc1T5juevhsaO/oRyTRczAKCkwjKFisyrCUuDf6W25WT34tXjOeyZJGV+VN2gZS1iWaws7u7ODcyjOkPIfiuMk3iypRhJnEoIvERnv8MckDxMGhOIt42NMLCqKOMh2Y2DeLWhT/w6lfshZ5WVrcX5+467M3wyt5dVpP4H5mEPFrHuojFzI8ghuo//zKdAcOM7yx6GLs34j7zzQ30lEluLkQ7aCwAMQepFMpKhs37iQGWqaGKTqlDwMf8RfiRMId+fVGDAsWH2ALhcskvkXqgc8HRv+u0B+415/insWKxAn440vES1OZ06gBM/0bPM0MSc54nJZ5GkG8Pg7cR8AQkY6J255G2e2XUgRZ4R8vHasfmI8Sg6DgZECa+4XYNLaefA2csrqi7PMhBjQBucTHAl2gf6uOcQMsvGgophB9Qkt0jk7XSA6gSMYFJ7rVlQnu0EG4WiKQm"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000684 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```
