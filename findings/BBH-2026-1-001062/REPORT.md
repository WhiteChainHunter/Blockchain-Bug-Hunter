# [BBH-2026-1-001062] S1 High — Sealed (`ZEC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `ZcashFoundation/zebra` (`main (NU6.1–NU8)`, commit `42a0218c69`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001062` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ZcashFoundation/zebra](https://github.com/ZcashFoundation/zebra) |
| **Pinned Commit** | `42a0218c6989c665aa28cce9c634e9777cbb8bc8` (`main (NU6.1–NU8)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:17:52Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZEC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f97e79e5e89b09adaa4b790f78049aa0f833976bc7d4b853dc644f4bb9d5c290` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `91378478892b76672345bba2a73c2b1d7c4a247905b5504db84d986c36dd8e20` |
| **Plaintext Size** | `4734` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001062",
  "key_id": "ZEC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f97e79e5e89b09adaa4b790f78049aa0f833976bc7d4b853dc644f4bb9d5c290",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:17:52Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4734,
  "plaintext_sha256": "91378478892b76672345bba2a73c2b1d7c4a247905b5504db84d986c36dd8e20",
  "salt_hex": "29890665eb5d3ca18da3e93d810fd395da6ae25193b783d0680ec2320ad66953",
  "nonce_hex": "009cce0269d091012148f601",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001062|2027-01-25T00:00:00Z|91378478892b76672345bba2a73c2b1d7c4a247905b5504db84d986c36dd8e20",
  "ciphertext_b64": "yejgJ+WKbncy85+fjsTDp7D1UHCV9qT88W6ItTyfjVptHJ7BacqRmX3ZFGMqXpYGFpxDCs78UdcIWFLbHXoejQf6gqD0kCupVRhPdYqccA02YgytBeQqIcdc4NYlFT1/tx/Q8GwFw/75WjLCxcCEPZ9jj7ZJDaQa+Xd4VNHJ8Mx+BlK75+wQMMALzhQaX73NjFh7U+l/XHJvuSCDuHPaJUROZMj+mNy1HSAOc4eopdah6mqNEk+qW3OtaetvEejyGMBc7IzVWlayXDHHEbOVoAXgS1ehIaMK/EdmfSuPlcwePpBhvi2ovKtKLReZzC/iRkt8IR6t7nXjgj+fFqbklfs57c66Ogst1VlT+gY/RHQh5IW32h684PRM+Lt35L+MoqAjhzxfUKxrLXDAOK0U0f0H3lNwxac2VFn6ghF0/utvNzBGDmszxn69eKatyzV5Gfa7eNfpb9qsW5z/QgXOQv1u8Nvf/vWxyvV0doGNgGfYcLiD8vH67WYqvx12G4Lol/w5ZblfXsvjBpKoTChXmZdix1LFVuziJxzGbYguPCdhmr4lV8qKJOjvwhLMfgQxuesMKMOt51fdUH2oagutPP/ZMskHP4hpd4IhWZHAxj9K7GfvlxHKlseeL5mSKjnOd8X8c7xjUe5Zw9yIp7zXvlWl3hwc6fQLbU77wskMMH/ipoerWtv40s3j69sBcUiGSSMf+tDxdmusBGjicgbNM2OM/BFJVTM3Q3bfS/cIPjWJyQz79MXsEktsYAy/kqoNdE6CTEcPTLbgFUZi4psiHWJxLo5AIeHDzBSEnDlFz6n4U4MG645XpA1NI4O/IKrbupOaZJoYr39xceom5JjqaOYMKHXsDSmV5aOGHgQFpYJCqvpJRnHkEBCD7L06wl0tDjzmRdhbt728h5vtKZ7ScaDiCd6Cx2+MhB6MnWuP5wrHx0QUXND1Ex7A8RkwodDDKVv4/tGGAtdR8P5jF+ipNgL+efbwo8QejN2gQGUe7Ix7K7idZjDi3x76f06z8Nq1+U4eQI72DsP+8oLEkrq//A3nyHEH4oc0lN/F6gAUbhyh2WCD27gTZ9Z1+nrnqxrmh8uFysr13FbJf3MAqzSwJd5JSXOexSrFUuTZpbeUSjYuq3bWbFODrYRS5SEW3Ox1O7YJ2g3FQKdGKV6u+6OEMRNtpLi7IFIenR/wH1kz/Ot5bJzQkthzij9G3X5lHoZ1aayyfpDoKKd9Vk8shsRZOW25HQnccSGwATlb6GwgftMvHN2v+bQ2L7/1/3BXgU4MKup08VTpDyYzAVDxbMV2plT1GRV0RsNVB6PlCWlWIDscmeqsvdpC72VHqBRmE42VciQy9mnSaYlKgUT3Ut0YmWNTkESFuWObwyQ0+1U8OsOuEkk9uVkYGm9kZNhymR38PtMe+WGfKTqtvaxLZalW0zjOXuqilXImsFIgsQMX/5qppuJQX+871jDG2B/4gnSvHljtKpcR/Fixs4aKc8t10kHXAslHQ71VVzMPLEOtslB0RRDvA1DGzfy3nkVA+vo4Nx85hnLP2BYAFnp9JihjpmDqGS4/E972hOVrsKhwpJwUujLwCop04zUxCF34DZ3g0635mmNSMmvSptb/zIM2m3xiq0omC7H4zqDcR5H3zrwCDh1Dr80RZGhW+Irz8R+rVWqwCMJjObizXnEEJwLHEbgoKKNApws8YjcFipkuNGmp8am7oHXkdK2C2R2dGQcnUr9RbrqPFrH8hn5drgRoLQz5dJ4Hk3nDCvkQyfetnQlH3+hfGxOirC/5SKjAT5MyxDQ3APtPl/j6SdKCJilqjxcyXF6em/NUdSnLa9f/TrWWb1zqxNzTFqzDQ+dfS0688E8vhZkrj06kMOOqQPMwX+VBBnD8zR5mRvq5d0OgrRaB0x54O0AoQEMd2L8wyuZTSSmn1l6HsISYd+OxgqEPlgUJjwasWuonadS7MPhp+7dad+eQaqg5t+z3reEEwaGhKU91xF7nzGXHfGqNLGfGfmPDKdExUctTO6LAkoruWZqgnLKs4c7y/ajevx+98C8e2Gz2BEwHA4U+sV22397Jd5yIovGurlZew+Ha6kqeL90wr3gJ+qBR+zbDM89hVbAUtdLijumET7lq0Zqj/MbYvY0HIctZbWSuHSEncwPhhl+spjIjoBFLG3Op/SS9THwxC913XAZewaBBdMg4OYeqoIHNvVkbeMRhtqRktCQthBW6QUePhoXe45+6pXqyuP3iLi1m+vpsymvWL7L6kFpoTaVOQ3RqzkgA+M+9hC57KydVCZd3yMebjOv5Hm3zi3M84UyPw6YyBA0DhtGXpKRZO3cbCCXNFyikdvPpvGZI/n2i6RsutzFI/+FTxaCyg0Y/7vOk9rt1iyWnkfBdDWJvQXwz/Jy9IQqEkvQqkIbCG8kjJIGs/A3kQZZ1R6FB3OqMm+VIGNUdn6wG3VReUBu+To82EL0fHXElAoR1OwJGoysxhudxiZt1A//jn/HHew/3ndNAwt4DNmOBqXCV/oaxwNzoce9NnRd+e2SmkhhM4Pq7cqvLmRK2v8Ix5C+StZQ4UlvJoBzAB+wGd4/TnnqrTEtCmv8f0RRTuEnsXiNtHxmDzd5byVfiREmOm//TQaYGEjwcvjm4jATdQnMFeOE2/EMH0rHeIpgGYd3aYoCdQBMsrq7/b0SIdg+5loYKNQM1/as71xgLH38KxSbvnQ51kRZ1ONQbNJH65++YL5+aEQ4GUIBLTHTUWgAJA+2ddlZy01fuhQ3IbRsPPdJqWMmmGJi3toJIMgJcDcQ0YprWkMP7nuPuOuBUvbPYaL0WNZe/2uEmT39NlCdpVWAfP23UZrisnYVCGJcaOQe87kN2gisLNurj0lr1HkXdUYvjSaMT81aMu3XVZczZ7CifeplnYfDs0qTM7ZR06hGkd4gtvcS5kZlzd69fQJtB0ol134piwUiLUYg+mAwaDG3UABrNiOMTMC3kQMjC+Vg7U25faCT4R1RivdCozfGGX2LhKtmY+SiCb2XI8CUL34S9mHO3z7DHgfzDqY2aeAtpf3Rmj6UWLtCkU1EQv0ZJ2BiotiNYw3DAylPAzeP4xDcnpHSglc+9qYsSBYbQ7+N0p1SZ68yOEG9bVuSG8FaifIBrk6fucT6TTyiXDgQ9B7UNM0p4lo3S2gacB9xBxF3pnAy23AAdLdGw7nXBREF1Ep0/KRqPqrcJ+uuLFd3+WkpOrsb/JFV9XpHZgO+O9xuj+4LVywIEbS5vuqHJr09RFssBgr9CHMX/70bfrKzbxI7UR7iGA9ev+canyXwMQQZEDCj/CXBtM6gf9bRFzxS8/w0E51/bkQxoMMc628eHoYA5Ja6+GnEtgPiSBQYgr1R47VrUuTcDp3v/NphOMJotd8T4jiQBaWw/roWAZWai0LrKmDLFSh4UJFJZYtTtg5MBhqhiGHlaxykcPo33GyK1/gXcijH/l604rm0GIPk0WDRuLskCAS84VvYGXApTu5MzqtNpp9z5vWkYuClyAaRYr5+2X7AKF6rD7Ue31phwWTf3aB2YJlcBV0l/8VXwoIqTTLvgf1A3Fl6XM98yizKiyVSmVQBmpC+MQCZ8tEq8oFh1QrnOy/xZbgjf1fE5WshfN6hmoX+1GfgQRem3Zk57g7nZSFy7pgBZgvklRYo8R98u6ca6d4R1h8NnEeNXRpoKy6CtT/YAsuMrh5OvoZk5E13G3Y6CKeApvRzRTtgi2G1w7Rg+KOC+v0td8+XkYeHanqOP/8dOZ857tM7mgOHNF/aMcpOJMweHlTvm5qrYGfZdVjyGMrvGmoI1EPt7FRzri7MOeoRNmOdgb3oLA72UdGMqB8qB2O6fyefpqdmOUu3VlNQor41aUBfmxNBwj8nkrvLa7tyIRhulWRIsclA/nHBt1XLuXqu7UqO+pBV2+zrAowdLvm0piKBJvorIE2k/cMhmlsSSH+j9RjSeSTnDQRAx+vkQxzOBnKwOvSq0Aqe1sDj4dLpPnzJEcpzYTjWedUHcI/NdqdrjwCqfiHFUnxyQyJCA8sXCYlotXfipCisAxA62NbTABm+DG9tgz/56XWiNT/hIYcfK8i08Ix5Zz9OkQjH1BmRDxl4XnQKJjecFFsY46XBNCam+lWd7Z4IkVdqpu5NmkQ1ZwAlCehOnc+j29fFYvar2ipEKLnT42xo1dVwrT14Ydc1Dg4He2UySgM+yBE4AXUDsdhpzRK18IeLhl8WTSnvjK/ubQRhEeBBBq6MiVSBlCd1hyF7pHB4iKejsUWVYOu/FmPir1id74a324PRRvS8cqEo6wuW7NDn1HuOirqmCMj2f0nxJmxMIhs2Y5puvhLgC9s8+TGwgSGrowRgoTehi8KO7rPXwVxPGYo7Mf7vXj4JGayun6KE3vj5OjYlBrxKkc8NPxW5jVdYXcyWOBve28QJt/74ZIrOwC+WbOKddYz7P2oTi1tgm+RFOsuVYV/LvezN/SYZizV5+jh6Mf5KxmwFp9BvXqbBpLEPfzd5lej8SVFblB32YrS3lBfohgCrZVyi3wffXUE4GmfV5rfyRVYFaqIhte22lujFpJcoK6qR0mI+M2RE0yzWfNN67EeYU8DVtz33ercobQOKQpotZ2ptc0Tz8JZ6QK2mjcRafI7YGHzqMzZa4jZr1HPtC+RKE7GSn6rmllCq83Y8n1jkUUtDxfkA6FLov09TC+kOQAFdONAXknmdOj/23wqryglx2IN644wc9ZjyQ8GLnlBRJfhGcc3FcbOrQQa5cxcax1XDm2sRyjtypILdMkhBq6rGLiy70VXpqvz8doPkiE5wCo1QtI0bzfCi/LaVBUwdkZ++HChI7WBAqpwL/aV+//FKsPRSLTrxL+zdM+EXtN9IzH07MUW1WIDUG+gnIHnz+lmyqi3jNSF3YDyLKYkuqcTprlWf27dsoI/zUpvF+9zTc8JOvXl5g5AMqL4CiJkdcK9aRyp4ysocLgkWSidLV1HWUDhx4hrqBQ3f8BHNW4yvyWgz24meadIHVZdXZQg+IIr07NLEef3jLkk6tMxpA8XFekVUIcCmdTAD8rv4ZvMVRNdVsswJtUWRByseS2Yb4jbyZcIrr8AfOYno30zIplCGnIHpIVavQtF2DnEgcylB8X3aJGwAGruzTbvqGkoqnarrN1SeS6v0+A2lLrm3LJhrzefBEtJ/RoszCrNG+YYju1wMuhinnWsAC+1AQR9yV9iFELJEabTU/NG5wmw828TjeRGEKGiYYvARP1erYRzrkGlLUB0NEn4Ix5AGsj8VL1KlNBJoyMQwoAg32VB+A281NecvW3vQaHo0e8E/WYa6ke4YZ7U+akH71okA9YAQlFzmIqAZDMNNuZdlUYguLVff0wNjSsyMdb58uR8CbR+WLPqRN+dCXM9d9I8POjbzrNSYnnuTxYHuDdimyjekMSkj+SDY3BZf0J60/SOen+j8K4DvNEP+BSkTrPbgQ9kZMpms/n/d382ZbpAnI1VhbIukOVOKnbpvkBpTWyECDdHhgPWmYmU9y20oIbzVYxqhzFRJmwmLfXmCYXuVQlZ6OhISYZSE5J2vnQgVuj6xUlwr//aDgJUXl/e2gXmF1mGTub1UHqcDzED9NDoyDqvqMzUPtV8FK1mjR15lV2o2uswdUs2ooHypicSIDuiy5RmPj7jd3r3suGeKjEsIgNRJ9GKXeVNx0QnH0E7lSYgiXiC76If6Cu3v648shQd9RZeT/glRnIYrX6I5/8VPyS62IcijvGBXTkP/g8tUPToXpZCE/10jj57I6tJ3qcGiwHmHt1sGgy923O2uqZI6q7Y5wB7Jf/2p66vLZ8L3C0+ttBXXzUiOtr6A4sOb4Hz6+DAhuWkRDOySadHDTb5jtGEHKPX/fhnlT4ak2NGdqlxGjNYPgDtIj4pK5bPGz0wAK7xA9Vx2xn5tjSYK6+j+tNOTq5Mk0TwUZRLSI/JM2l/xTz/dFqGhboywR/tanZTAPTJavQwOIE6NjUVpztBlRnPFhzt9MTmkZ8hMTF6nhnn46oXTRT3excJTgP13OgnkF8VgDJ2BqM/iPcDUIuN4c7PVurngEacwaK8JGwcy9U+qmSJztG96TUvWT0pruALLFm4gz794QHT8HLBKuAhNUrY2vtWw2iSjqUrb5gITObvR8p0EWWPprMSIMYbPYOXAP8H8bJPYrC7/YtoSum7QIvqJnz+miEx/Xy43SPV5hHW8lcj6qCRoQlIJpz0FSYJ40A4TmoCGaC0EZ6l5M3/8ktJjBOhckd04Y28i15PI1M8OTjbUdTyT7zFCmFC9TZV9nnG5edVIsIOH51/IMvoRRNoX3+LrhAav0F6nbmENdIg=="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001062 --key-hex <256-hex-char-ZEC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZEC-2026 --key-hex <256-hex-char-ZEC-2026-key> --write
```
