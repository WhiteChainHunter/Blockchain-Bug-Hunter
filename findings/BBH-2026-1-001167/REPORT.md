# [BBH-2026-1-001167] S1 High — Sealed (`XDAG-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `XDagger/xdagj` (`master (v0.8.4)`, commit `ac2c1457`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-15** (extendable on a case-by-case basis upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001167` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [XDagger/xdagj](https://github.com/XDagger/xdagj) |
| **Pinned Commit** | `ac2c145711dd989e6f14cd2f39c7160aade43d50` (`master (v0.8.4)`) |
| **Embargo Window** | 15 days (Sealed `2026-12-31T07:57:34Z` -> Scheduled Unlock `2027-01-15`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `XDagger/xdagj`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `XDAG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `562f9ce8fae03abf0ab1c527bddcce08a15b198f5010b629bb1116ee9e23721d` |
| **Plaintext Size** | `3837` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001167",
  "key_id": "XDAG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a02ee03be59985ed79e0b58e705bf41215d264f01d37eefadc8b569327af5951",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T07:57:34Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3837,
  "plaintext_sha256": "562f9ce8fae03abf0ab1c527bddcce08a15b198f5010b629bb1116ee9e23721d",
  "salt_hex": "633af3258515c07201ebb6f4320dec697ffaa5355bff3c506218407d0d719b27",
  "nonce_hex": "3480d3a40f4d3700beb77c35",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001167|2027-01-15T00:00:00Z|562f9ce8fae03abf0ab1c527bddcce08a15b198f5010b629bb1116ee9e23721d",
  "ciphertext_b64": "06dKBvUYqsY8sfSlcaXIEFcu20D6+/N0p9OWKM9hWLqbzbCGEp6Bvh1EkCe+3IoqEAP852F6j3KxBqieLlZ8M9G13L1EAJOdzgawTZqjPqrL/ka+9lHhWiA3oEsQ0Jgk1qn3Qs4Va2MvJYvyvkbhkXsfXCwbQJg4xKPmML+At9zWDtVluroGeiGN0NvQKjzEdIBprGTBUT/m9UK5Xhlmck3uLoMMb1Fha3nWusLW1xDWcfkdyA0eyvnc8CjS8e/p0rYM2HxO09X4Km0VlYl0hE235QSOOqd82/JlKdLoMWTpdkgXEM8EU6WMIhqAhjbvxpTkNJ84sIfoRn5CDHoPrIXTqOM7DjSK2/+E+hxO0kKcYbSM/phh/QROvBjPVgSRyQB1x/71Jpebd+QUHGWjrwpaecj3K0G5vb4vaT45eX7RyrqjS/rwY2YiAFBeNWX+4S9byF0bepnmlXcglTfW/iSuz2fBg3DlfQBmnmIdDTO2fD8uQXlAuRRHdd/bMUa+I1421G9Io6CHDdaVIde4UBAKjtuoMubmmERE9JIpX30udozN5DwVTDuF7nIAURXeFdj4JI1GBpvxsaPXX7SnHCgTAgHG14BnXGVmTWv02gbYSGgGEeJ4gRJ4yN/+Jhq2MLBonNDuDhxvXQVYw1bh96G6mnXbmF5fo2+8m3Q6dKy8ZojFYQbwJ0kKcbS5DhmWm0s/77+7vno3aJocJWxKiF82f6lwgdZswp7AgTppALXhSXXmmmnWUFtpY8Aa20SzR6bIfxJtmiAg0ovVt8mKnIp3G3ogZYkAsUYrM58EMbfujAVTlYJmVNY+Gshob2RTsLpgB+OUqtMrZSRXPKqJ0v5Eug1tc/kKabbDemOihdfCfizZVzL+5QMfe9K2YrCdK1PBDtJkRSCtCOb7hqwavp7XyFE8UIz+7OQrOyGo4OGPqRPZR1AmHZmF/85VpDRT7tND+zxGb85EFCbHI/jdzUTybriNA6Uzc9zR+wfZjcFCKR77LyeiIXCO0rZ2W4eYwHxTWHTihBRobiRkTf4InHHr45BnF2gRuJO9uJda0RP+tluR1Zbl9nykGQ+x1Il4SUBtvrLGvBMpcfAea/cm31yYmwnXyMBbIxQM0G/jej32tv+B/0DNRvF+1qfi+tAiLrmrF1CcvmY+IVag9Qu9oDMiyrEiqVAT74fxldG3j8ov/Drqi/nqKyJqKYYuH8jvslrhDySEzDeFmdP2orPUo5pCqEaYitb5UflR8TF0Aw/pXDZfhRuemgkMFjS2GVNzZLBGzyqDawJnLNiSM+7CTWb5qmEDZGXJb/jhZJj2BcdvJaSbD1km234vh4pHiLsczKpPsh5AIOsNxfVHKASVr8ZVT38QfzudQHNkerMIIxADjHoSEaNVyX37lGf8bsCQD9QN6IDZIO/3+C6h0qjzoXKAJB9cpGkmVwWMqJWU8N+ewWiIaZDe1z0bw1YtO0/DiPbglZBhxwVsJt98ET7+av8liUXBh+bh6+qtHTVzIsFjaF9vKup89zRVHCRlGfUQ9AYFOb7kgPc50/+Rk5tzmD4gFdKWWeHw8fhmVB57hUflZVquAKbbpqY23ZE5fWwW0Jn0KcGGb39xKND2CxdIHhyFBzWodgdAyNDoRrKvhMgqwd2TqsE6qUjcCm3f/PcWqw33MuAbj7D8la4zmLJnTJ5XN/SunT5+dx/1rx60x4U00fD/ZrXZVijgKx8jJhkcHpfU4qa8nEG9R/yPEmv2OyNYEjyKZAtxzNpASC2zWJsHf5YeqaCVW3XCFTLETQI+aSz8KNWivWsmkz1reNJykLb5X4bn3XMzz4/nGiixDGe62e7lKJQvgqDhiligVOE//wlOtPTD3dHqEc2lXxRWgEKAAnL023sT1h31S9Pti5VajbFgPAJ2b1UMhYla26HiPJTBNG1fKSVB39RI/krS2G7Tk0ONEULQ0xeCIqnXgtyGmG55QaenCqoRuhTn8uXqAUhnlXV353m94luAKrv37xa6GnRrkwfxDHE3fWosa8CWfK6znAbV4jxAE0J2Hf+6ge6wS7P0SDfTK8JOhtp2ZnUNOnGdYUZ81NHMTRlwSwEDGVDjqCv9nWC0naNmSmQoQRb1uEiDyKSMt1X/2luLg92G4khoQtIO90Chhvxr0h1BP0uiFCAKB2xfxLxeGNkSXqwG3rehMlYSvWloJn8nOML7CcWngeO/M4M8O5MaWdgB8QWk2P580SfFDnTGDnK7UEkr0g5yA+GR6ixhh/c9IZ8OU/NFG+m4Pf1F64idbPKFBRG0V7Oc4yAogTIt0DnuwADIrwxkRRzFbosH6LW8xAjJo4GvsEjJ9ZqYXoWMEHZcfMx7hAviRLxtNJQVj1amBPy78C9m0xYu2OoMmeBHE9ci6/G/IfZVOdNBkLFUjbatJPP6q1H4VUGK+OFDKuw8ScJKO9BUbt8RY0B4kv8Bn8Msw6wT25je/NxDwScgjmGs9xfEa+F9TQw9WWNpYxbdMQCI46WgNTKS824RJfeqYXhIib4D6YWdrwcjVy9bcU3ySnZHfSXSbaV1ox6PJrCfpRkZxstX0PVAqER10Nx09CmKF7HADGVw+nZ+QxqdMknkX7Ur/SL6Lvdpix7wib+VkZWs+5Rp8MvNj+ssUp8RH6YuKcTITFaRXr6h0IME1mroZY1acDKqBC///GfPcAHj46SL3BOgbjpP1wZYE+szpYyUqd4V16uPmjrv87BU0ZbZ/3BnVyW3fyndATEZYwSzcaveu6ipW4hcvph4+C77kFQ4ITWwximSw33EHzJzPI+/a9TsA5Q1/cgW50Yk+8zzogp3NHGX6xFHAYRryvvU2DnSej5mjhm8vwgbAyGjE6Mst9aJgKiv8Vjnu7CIRdDtXph6IX5kT9yOfo3JBYR5ij8/a5/78llonnnDuBXoBUTDBgYPt8mAT90yENfGVm/yk1FmvCha95N9vCEHEo6PAsvHiuGvx99Y88xWkVoAt7qsACaVQPTshAkXLPu59MdHXJmzZg/4mirzSnj327J5y7UKAdpaj96CnMdwAl00lhbcqHh9ATM+gn6rwjhH7FYpxzNpGU5p/75j3hgc5fIY2rU7g2Mt0iucA/zHX1YTJXBLdrCI8rs+8Mi/+E0Jgv3oKcKF1tldADqVdMAeAvU3tMU2bwd22CSejuFsx2RFQG29Pkr3dXPrXE4DOpQWisikNEnJ776bnwgg6hkPi4gkkf2+cOXZ4rY0iENhezkkoHYmQuK0K6kR0UehUHW6Yqhl62BwczJUa4k/kHF+I8hxoRH7Lo5FIi77EwWysDXszQIjoDtN/4r1BzDEAeGmtZRUE9lmx9ep0ShnQHVTYor/zriRD/gHfKio7UZd+AC91aPaHEgtux/y+Jl58iftfzlbFg0RooxxZ0tf7xetP10YQS1g95wN8Zk94Scj2zWchVKcCdcs6JjkMerH5BsfAmDKxzC5sbb6pMF7KD0j5duOhtXSdnQiEOS1Qx5CJEGRCdKx9ikmE0GXivI+I2hxI/+vsvNWFeL6nJaNO45sKwljkrKyIs7MRmv5GclSH2UCu12HsxH32W2OTA6xJLsSsM/gzYCKWVaIQt/utvRNh/IK8w2vQcKvVBEmsuuItkayLagU1yEXqMkB4K+QORW9lZMYK9DHINodJYid/wnBbL8XalZ5DOOf9lSTzIJ0zFDPngpXJHICqtn1s3zx8I2Hdyk5BxkAg/a779HCyrWMMnMqQYm3gkqLUtfKGxk+t7ID6yUlu5z4U6Yu9r4pN3/HkADMeVvEQa5yuJk9x8HsknYPA94UREuJRBZ67a/7sSMh+OIqr3Xq2nHi4u2N/RY1hibdjGVR+toJaYjDzTdsnW3jgQu7HoqFV6PTfEOSmhuRheg8Bw1ZwQ0JjpuVwswLXddmuGTMlTlsuscsx2X4QhAo9GMotyLNtUgOmqhqqL3cgE9zCIdAELz81u8Q7oBbJgGriU+/9JHhuhCiro4BP6gRkim/eFuWpxKZXSGVDh1bUq8k+vABJpzssxs1iUNXJGgJPzQ9a/RawGg/FGdQXPsJ+avMm979zr3E1jt5ijNVdF/WAIbuRxLtwARtgsukBNPweeQmWyMclJ/s/3+rNS7qO7shHa3vEhC+FvCIhM2JOxyFiVGgWJ/Mqevii4U2O1v3Xchbq8sOS04+kI9AHRgCsGV2n+/qjS+VKZtrc1r1E1iSBfoA7Wig7bSY/56rsMVYCE0g8otnPhOggxykM7zvKkfh8fTaEpAJVEx3rAJapMZgzrm766maFRZkxzk2Nr6s72+V/ZJ5kR1HFHeQKEpDPrZ+AtxLDx3lSW7PNOMLY+HLOxz0PG+uzP1/DG33EN/yqDF+ZYxAu4+bUCqfV0dPFUsWhWTX7V0TrMtRvVXsnL6dodP10Hp6b0LeQAXwBdA/vQOgtM+5nVG24ZgT4bmEg1zBIiah0fmJaoxXD3gmaXBw/trR8pAqkPChcN1GPXmTnvcwsr5IGo/e7NBJ51NVqXgnxzYLolKa3oAbpVs+JS6Lrr8V7PdLGw/osP9dMVFFbxfkcckPVdp/FGDqiF2AhNgOK4HEF5GQj2cq9JhetT+xGBLjW/LBlSb6IsuaTPFbHdAN0s4KyWJC05u3zgmG9aUt45anuRJo9VomdF4sncYNLuNW8NiHUF+ttBibTyQ8BB9hYN9Mko+SRjliDNQKNALK7S5KCz29V6almXY9ZVPT9e2JIwTxMSIWtXFhq7tEBmp+3vw2LfUHRWlCcBwXwHFs9zI19RiIWFwSmmcSYn3fKTWTX4iQ9z+i7WDgxqgc7OxhiMZqCJZuSMH+P8Rz1LrU8xJGgsau41Kb2IpcGI2mlrZdNpGE2D1zHxk81cCO9mjOcyfh1angtV24CLvBIpO11AXp2IdLNynJJ4XIhJIxmFhqzgjGThzi+WKi2tWbSbbaDi332OXm0BXzoLeBcF6sWYoKoPCROLXRzXE00N00/M8QT6Wy270toFkAcBjlWvg2rgMmGWhEYVedj1Ii1OUreARWIUyV5aC5I5B6qQcnxVh+Q5j840KGVwk4m4HRBAHHyW00kHEinYy6WyW51WNA0RmYveb/Vri3sfBZf5wSycSiw0jGZ32nXQTttbYeQFWOmIX/trqStV4Tww=="
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001167 --key-hex <256-hex-char-XDAG-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id XDAG-2026 --key-hex <256-hex-char-XDAG-2026-key> --write
```
