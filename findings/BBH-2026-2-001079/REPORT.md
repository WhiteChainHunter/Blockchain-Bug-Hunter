# [BBH-2026-2-001079] S2 Medium — Sealed (`DCR-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `decred/dcrd` (`v2.1.x`, commit `fb1f4b708d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001079` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [decred/dcrd](https://github.com/decred/dcrd) |
| **Pinned Commit** | `fb1f4b708dc40e67070aef3dcc0008c31491e8a3` (`v2.1.x`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:00Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `DCR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2da898e9aad06337d699a8b847036437e9e281257cbb5cc19e70e5eb78059bfa` |
| **Plaintext Size** | `3633` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001079",
  "key_id": "DCR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:00Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3633,
  "plaintext_sha256": "2da898e9aad06337d699a8b847036437e9e281257cbb5cc19e70e5eb78059bfa",
  "salt_hex": "bc2ba169908fdcd9d53df865eaeea5ed74fa231b0de970f1cb376aa1132b8767",
  "nonce_hex": "f2ce36a00157d82a7b389607",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001079|2027-01-25T00:00:00Z|2da898e9aad06337d699a8b847036437e9e281257cbb5cc19e70e5eb78059bfa",
  "ciphertext_b64": "GJ15PP5r36ib5iw5h2ffwNwyUiCidOpnwVv/8pLR3QBH2sTUTq+Tl0qNp+51WgNktrgKa1mU9e8CgLNo3j8BibPNqojy1LOJETI/lsEHbPnCiyyjRxTa/VpUEbNf2YENtGUUKPg2LtHhZMCwqgspw+4cV+1pvtzGV/6LMx8fJkYyYClnpHgVKXYgEHHA3OkFZAn5yi0T7sdxBnHAuQZeJkW1SryzMUZCl7ybHFj47JCqDFPt3tA/McdhxtxRI0VzQf6RYnCDc2CuFTMcrHC2YDmLGsRqoO4TAQScNacLltpSCdL/bu9FXOzvH2YsmfJqO6P9HfsRmNnMWZOoYnFlPQQpSN2la26qZU/pUDdnmK6p7QBozeIVQpn1hlgiL2mxiQwUZgcNr3V67fPAFW2j3ZuIGHVBvVS7DOsr2oY0NsRMCBbw+NnEpyGB4TZk7OOZZWa7LS9j4No1P4Tu6OfpjjCSff/lGiWwe5HQ6tLMp3Rlz8dwQpyVyX1Chp107WT6MUx8U/RH+5O0zv3jKDtIy6i8G6WvbQAsNsuD0IKoOt73G29hleGoYoDiyHtchEaQl1uOTtPm1X/z40tqhjiFK3tavavEjqPHYNM3eUgyt3ZD6QGkt5TjloMirPhOsiQas4X+48+scit9O3MjoZUg4od4E9MLS9v/f7FHcajGl/eiJlYNilA/LOUX5rG3o4axKddiN2MasD7yECc5jBYdoMOloipwuZj7PmV+v0z3F0ErZrS9XJOfSNO+WS7gaGJ3by2s0cZmRatVKWTOlxxKtNQanNtyMXQ+n8rjDF7w8FAYRFJpbXvV2LUu0hX88Y6pXWhVbUhPbraFy0JkQgFWApR8VsT9vovo6tdUgDNO64Z1eXpoArp4GPuktMUEkIhWt3/uHVxZ0RfiT4CxyiIi+vTk+sRoqtbbPPQmfzrqu4GhPlIjQsyqZJ+RMiMUQ555rbSxtqgcs0PftFamNr5NAxAOez3UeE13Kt9+ys0rv5VoNfNRY0OLO2SjadgPE1E/1kx0Is19SvptrSLtTO1LUvObUtFo1N8SOCacMB4ZV6FDigyXFT8WMsMxxcQeKTE9ZzOq7t28OyRJh6/YGdhqaOu89lfD7XdSMZ/TjrO9X/OX3kMhl4zZgh7ERaF+wPXgKf65+z0ldISetdjaLXw26sNFZrCaU1buJtg1anEAOmpkJusnb3Dh3h6KM1mXgsb4tPjEVgPI0Gm/0CSIX9nmB1jB6MpTPE1h4xa9nzCoUHDqRxzBtTnRxIXBnWJluvQ5TtS1MTJLvWNlOEaWZjfki4VDBM36sl+8OQ2d/ag2Bz1xeJrDMWhwKVxHYKWS5NfwF/xU3mAkqiwe/LW4tCIxC7ecRXJfh3lh8xKw3PUb5WvJjVXciIvm+9bsiMlKeahsljW+RMIfl8+TTZMxp5nKikSZXOwct/ewhw4qN1ZKa+Kt0laTjAGPIHIym7CTleFIxOC5yi1N+dlvGeOCO+BdypUhlOsvkUqJ2OiFi08+WIqFInTvV87hh04Fo7oev5RIokilN7RRkVxf6QRIsn8qfg6IvmnSAaTre2EjU8eVYkev0mN+pB1jPgfEysWyHWPhjTk0BE/OVOf6M9OGW2Lt96gJq6gDwdR3zIWpF5FaiwFk9oELSYvf25MAXUIpL5fOdK07pKjWS/HqOfc4hF5GqEcQWYfo/XxCw2s+ylRvWoUVSJuJkQ6aDzX7M5B48bf2dxRSjquDeJ+9+T+yB5jxbYA4RTQp1/9Si5U+PFdQgm8W+4vACBcrt88WlVMJUBU1AgIWn4/Kd/QyJ2qH/TdptJDHdd6cuzEA56ArvCH5aIuCPbAkLxGGLCFQ8dfhqShkEY59X3156S5K3L/sGPQdt1+tyaSiGvG12SjgOwF+VNOz8kX4mZmjIYuSwAm/RZ9TI9nDC85HjHmDo7UsfAiPvU8go9SbrtR34nvMXC02q4dg/EJDij3Xg0oFnMDaIY1UVI0GS+rpoFGR/8jKg6yRtm/x8pShR9XRKl4cE5g2NDmyWreKMTIBgLPv0QkHZgKX6zyd6GKNmJBEuH2kyA+VqY5IwiyuMFwN8cXXNqa9yxOpbdjbSrPTd2gDIxLJ6OhVdKMeDP9nHk7L7SbSK/lFkr4lNXq9+O4r+1tDlWKIGeDG4aMpp/Qvhs6QfjafBR4KZTC5r3bzxTgmtCsmISFUIMKUHmsyh0xaqiS1hsTycCMarU6DZ2aLSa4ZJql6RKIrkEwVyIk48nDDlDDNapVzsZ+CG1jDkOz5njEzT7F8GnrRbhwPo87cJrJpqirNtWCndgILtEZ33kyCYwUPF1mGQgFXA5Tg5yuhkhww/NwuWG2HZ7Soo4NtUMcjbGc8KmCWKrvCUsag7RlAZQuTJhS1THOAYnBJf+ynZbZzIDFfK+ByhPSInawxTbv1AyxzkjQc8bdKzKjHu/XOXIgEtYVAsLYeEGuF9I8abny7mE8B7JDHlbxm478ZrCRp6n5j9KDkR7EF8CVjUNyU6miEGVpsisXM2+3k2ulLcAao/+VT2mXLWs+BgifiqFjl6yZzfRkvzcWgFlWoS5MYlclcALQ/hCmltg44XZlzJ0JY3cZEe9dbyCUksC9KemKVeBc7t91ZAhA57fyfkzkRx4XKidwCCzEt9xHcl+UY9LXUN+pyzDRbKkCQ4TRAGu5l9ur/YH7yB8PRjFABIOoVaoJhYASfdbMPWh/j2JlX8+xMoGwGzH6rXjToSlPUSwMdy0mw/WCISBO0EH/No5wP2ul4LA4WZegNei0b2v/HAl1pMpr6PgTqo96CBcsFqi1c5n+pmg5Xs98Ktcii/JVRFue/mEx5YtOpqeYHbf5kfNhR7ddjug9rRgrggdoAEXYx82safU6rMbkPkhWqJhHAHbMWY+PmXBvCAbbr8uGY3AqT5yORewz1ijLdKjaMI6ccUUTz06uPG5YGS7u9vYIlc3lHfYEjkD5Y09FClVXBaPhxTkwlv3MDjIG7ESK4y8cz7byJPJQulnrXyKvLjWyjKYLm0SVaCi50SxdwRpj2/zjMCz4XcIbXjMUJV4YWSZRc4j3kKHAa/Z4dkK7VnO2ZhfA057K6UClyVj7QRtVqjmgnc3jk4fo9/VF27x2Ct/KIzOwk6AM8Q1rYxZ339MaaBHsgA8NqrXO4L+NbQNADV+MrTo7wCSy5Nmm6hVrUzl6A5j+c97VYIfkRg7o011I8BVbhY+Wd24yE5kRHF1uoDOA7mhIerCiWSypS8OVKUNdeB1Sf7ZvZd+O6+GFKKo3sstWDR+O6o5kvcsz9tz7rz6c9WjT21PBr5rOFy9CP7BqusA/hNLTOhLZ393hW/z7EXxqnRh0oWynLwgMAbxWMiidft8UpjGnRaiMRO3KHoN99iZeXKhflcOYqYNiYyWnLl7V/t7oA3mqCPRePqTp6rTEKM1/9fht1vaX/zjgx+mx0tSnLVmMKcaOpkIxsRxfLr83C2DuZuw7XzWZWS7w+sOKZ6BO5Yz7/YnwYNPCDvhV4uGAEKfahqdSE/bH2S3GD73fG7N5LoREo2Nt0rGkKyQXG5glgKyjfdeSQbtDBKS56X5aWy+FfiyoO/AFhAbsMwIA62A6PqrFptCteD7U4GIywcIMGtJxG78X9Mo1bgYkJ6V+AaSLq72/c++aIwMlGRPv/wzig44OxhKXSlUo3OOqF35oz4opIzLfIgtrPdl/I0+AlarPf6easyD0cBIAii5wiG2Hy3VRIidK/tCsMcB0NPwYuh7GrCopm5z5iSr6Huvew+IxOKA39kEXk1bbaFay08rvzl7+TicdvUQomeQyqAcB4xEkuk8tRcqCouo/sEFU5JkZ701IuOQi1NNHyFALxBOZu8gcQUxHTBivMKJNNuBzlaTwf33KVkAWyuI1dCDqIEPw4gOM0t/6fry5N4C37Tqkh3wcbTF1/WrXwsQq4hR/r6/THPTrcDSbkopOoXLJ02ABwRaxxI0A3TEggxztmbCxoygY1X2mYgrRvfdrKrqBVXLoNmBEp+A+oIiDSYw1brGaCsynMfDJARSWVonWF+zbY2noOvYvnVqI9PqdvnyZZy8ItWF6YJ7uXfb9Q2Fon+AMdFRMRvaofY9C+MzDuJFSU7KBEPZzObuhfIxqIb0hQwhs+s1H2cbriwS643ypMabGpPpRZ9uMni+oY23r31lWqWtDOQAEvf/hHoOTe9QjtyY87gxQjVcjUFdFauxMby2uCl15b34X80qjfy03F8t6Xz8g5fZionkW+2kcb5vmXSq6aQJ3Tlxhq2UBveChcVKKPx3S3QXK3rySdXzMCIgTw8mhLEGmkpLZxWxJYZgzN7K84bY+R5gumiNV0ZuRNhexGbEbheYa1I0umb4OJX5p2KpXzkl3gMnegA3of+JbnoMR5cZ3F1A4/bzIRe+6P7qtL8NWiBvZZSVtg+qyVwO59DH69K7+SG/lDxrBIBvjnU9n7/ME72sj0cuEAzRoViCjveHr2de9p5W8D+iLmnnGVgmgePr2yI5TGOHfa09WQd2mU63h0X0Zbb606dw1zyuNKq6AlnrH08tgbOUERibhzO0nSBUVaM7YybXXDsmZzAdlynPgFdbEnmiN/0r7QVc5Ua/GNH3wqIklo25yrYdS0a3tohp34Wb1LG6qNvwlpo+E0DWTYFb8cUcfomhluj1JkUtzqqDxVypKaHQvny+xTSnBuE8j46do2rYfn62xXe0x9H+hCZgn/u7T/+PNuv5Sqj48dZ2Yvil9YnzOlyY4sgnxWlnUtakJ1q97ZseR4d++GibjhF5svIZW64FM8i195t0Es4P05u/LzYU1ejvER7PfVlzn3RWco91XA5ZykGMwblAloD60w4Z+liZqiFylcCg=="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001079 --key-hex <256-hex-char-DCR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id DCR-2026 --key-hex <256-hex-char-DCR-2026-key> --write
```
