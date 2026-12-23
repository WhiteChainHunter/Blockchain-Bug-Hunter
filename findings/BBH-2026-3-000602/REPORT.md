# [BBH-2026-3-000602] S3 Low — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000602` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SEI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `311c0c929833a8f4a9d53ab02122272080f05cf138ceaf391e6bfad55611ef56` |
| **Plaintext Size** | `2728` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000602",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2728,
  "plaintext_sha256": "311c0c929833a8f4a9d53ab02122272080f05cf138ceaf391e6bfad55611ef56",
  "salt_hex": "3e9448ce052dc0a32b7fe6955f7074abc257031811fa2e26481904a4d1aa72cb",
  "nonce_hex": "1aee241afe6cfc23c11269be",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000602|2027-06-23T00:00:00Z|311c0c929833a8f4a9d53ab02122272080f05cf138ceaf391e6bfad55611ef56",
  "ciphertext_b64": "Z72oeNV0ArCS/HrVI/pYgBejU0BYxSgSNJ3895pKM4K1kUfhylGnaGxjNmyuJZnum0CGfJ+f3NNJZZsR2wRCzLA7SNNvqQsv4Q5wccv/VR0JKfsjufFxONNgLXixhVFhJZ2uzCMW12yvBbUAUAYKII2FqwG0hw2QGXQuyNjpYDE6082zE3AmAkoeJpEpDDNbzvtPE3hax5wALeHqqX8D/sTzMM1ZsYvCe/i9gpmUz1DCtpwfcyyIUGp2k9CjycShDKldT3daPVx5XJHrwdxCNPhRJi3rqUlu9WTb11PG2qYVKVyx/CDrj3he50Nvwulb2Zb6e3hhjuIZefeCX4hoWM3DDvIecgosUkYobvXeQi/ZAd31M7FCSQvyIqfrwUYbkE3iiaA4SY3by2w98EJBVRt4FErASOmduXS2sIu9Uz+CEHc3AnWEzH28wvWqeqwEK52mf7W3G+S7krUsNatKA4ONd2WS6/R/yYoogxUWHKpGRyacNp8UNccnLno07ViIrun2sUALMf4OCaZWNrEqumnMw0Pzi8kEPHkPrjCehFsvgViVl5v5jJR2x2sEsCdjhHXL7QFOYf5e9f+Cd/PkGsbzIu0z8BD01b8dHULdpGJfKkKjT/UNwkLK+edmmlqsQdFB0vh1/F/UlKhtkZyX6VT1Y27QP+i6U1FHvNKDlR4pAXMZlGWp4pyfQxr367qfL9J/i3mBvnb0mhWr68BP5fjzb3eLzuQ+oPTq2R6FbIZotpiG7YDEd/uNy8iS1XRO2/OTJ40YV02M2nrlCyYOvc/6r0+PSCaV/ew5ZiDcKcd+XoDMn71O0nW+0CO0o1Fbkf9u464+WdEWpzxmRu6xX/9aVx2e3GaF3nBwwFUmKR6zEK1h+Jbnu43hJqiNs/T03L98aGWb4W+sqejhen0xNRP0s3DKHMlg5KrxcCmn3E3Ma/Kz6MDkyl/tz2g9nMn9j1XvHywl+n4IPKO4G13ZI+j71j6eu5NCVAQRPN8/MEgOFJv96UER6QaAgXCXziGY34eEQMavH+/PtgKwiXutuqHuRQvd/oOdMkaaRljxyQecCS26XDnicmyyuvvPI81UdSFYHuccSiU2oQRW5bIWTOpUTO4izgZDk3rtHrq2mYUdOYL4EQEs0yni5c8O+7Q4d1lrqjHXMefulw/4HZjKNtU80oauWNyMKmSRczU52vDnbbw00rreurHfP6w6iG9oTfEcafpEeXDO7zb+uUbdaDbYWWWYv5MVdH8vy2n+3Y4WsOFtDsQR5vfoaQdm9qzRs3JRlUv9se19vqCpfrfVRcGi0i46c84XLo+ynMdCQ3sknn8/YZpLbTHf/W8puunHjjICweb/hTGEB1IU/qOH6A5PqyPKSxnx6uMXCCDcB5rlnQzlWS4ZXcKLcv2fyKqLCIms+dmG9a4j0bO1+R2Zh0Pm0DJzuQlVCxieL7JeAhk6+8TeHpiovFh+jKFnj8pE17SHPPNUy2/DlGtUjo21ZGLwNSUX/6lC4eVYWPlq1xgIbf3HvQCqKkbMyADi9wZQCGt3XtRrUWZcQrrvQWWXjwpVE5PeAlPf2XDBMgmBK9dR7vzsxiWKzShT0bCPBm/sfVgFAwXUY344Y4dRv6hqsC2tDUedSZgkzoo6AbEI61LXTV7J8qAbPAAZOyA6QOiZq2oZHRi7wFULMy/YqAdNX3hmlwc7rChMDbWpyjb5qtAWWhTp6LATF61cvj9xo4uva8rJUhaq4utXQvPhF0HCLqVYrEE8ByU++M/WyCc5HyYN9MRh3lcUL/kWUEaipikHlbOlzw/Kcal5Gc31/GfbN+5g3mE7bxJ8fjtMr1So+cvfu3RtXSrbkj2U7bbZT3sueCRKFYj9zj3A7P8bBUQN66e39i6hSWeyRWWhhBuUzXM/BkBQG21/9CKZgJy76cTKWCWoMutrZzjjYmEze/oKoQ3nW8JstNCSmowVyBJzD740nPMpDF1Y9PKrjHqSUktlvdt+hU6wXAQA9NW35Pz5uVhbLibnSOZgxJ/SQjvDU2pmBQ/v9n4T2oAU/NQxqzzICTwUWOWCBRGiR1g4o0OIcbY3jnEiW2lWSvc7h2eFGYJHZIXYNvOiNz9C8v/iAOZjuKlnXHswTvD/GShrMV+L8YQ6pXifTHXoFmw8fIDCQt31rSiTCzNpJPRnRbpzlqI3OBufpVNbK3MZgoGjEtgw++yUvlvyvsjOfbrl6Xg+fCquQCTjNVma228HuHcrsJ59bCGZ66oILj+/jSKu0qwHQTafsjUw1rOjBdHPtkZEBpSX96y73qm4+loqCT6suquHJz4z4/4J0FoNTw6nR0jaCmAaCq1eIhTTKi9gsLCryxFbEtln3u3rge+njC5ITgliNd7qEmN14bXZyu0m6jL/ihG98gEK7sW4PQ6YTq+z7EaR7Jsjll3Fmxw3QAg8AzKrqueHpWgWar1n7zcSjHEpay5YgQ+xe/TYuIeDZP7//1YoqbCelzmmX9AHcFQPua6+JNRGHYq8pPLpyYSor01pq8ZMyM1K+83JCZ6ZUqJFUsyrP89GYkLccHYmox/75S8Bm/GkuR4+xFRq37VcOcMuwerqGzfX0kXelq6649f9pzitVit1L+OypiRKrD1LyX28JI+KivLj+BCnkT0cFCTVoFDAnMHkqhyBS2ZF0s5yHxs3c11ZPUlNrLqo0e7kVTmI4BfIoIsUMkDA+OL93xBfL/uAefEa36l9rbUE3A4UgQ8yS1nNgcwuuzvFKvlOqkrKerwbXWqmmbJ9ijscF2AGFi3bWQpKfohfuQCca0ZnTLiJYXD/YwvSbUTXM7Mb60hri4EtulS1xebtQAwbqBZqnVeq/yVdDP9k0cOEynvKWMB4VjF4FAx+ouIk9JTPFTEZ2O9tbrsv6g3PB1xAmBiDiwzlUtMtobg90cYTg1yuBbSCfKGKp4gx8r+2K4L33GEYoAEVpNWymDV+Gfhx3d4tfdEA0O4t5yJjGfe1oV4C4+hfZjkYQOpr2e0AkC8pRFKAgyMJydHAx19CctJ4hgtFqTN9E+SenmE72GwcFegZYGiS6UET/qPYQ+1cwQe/yZJRuNFy9yOK5o3Lio7yWj7vnf2stRbbZAGpUsZ1vVRSLrfX8+YC6fghQJcehrsGUZ77XfawcjW1/FVbdK9AN50WhlQjnIrwXSrRj0p4cX7Oq9n9bwTbhDknnTMfPx/xml8wYuw2BbuA3qBBCBOnV92CXmb9J6QUap4Ocj5xdmCH/HFeUwaCquiXUeEK32gxshawr2qyhX6nI51GZcCgMCz92b7MpeLuunEYrIPkvgsJBAjKfLhO4FHvjVov8dRUHLEAZQb0a/r6fTzdZ1NMFUmIaBSevEkHiq9gPGgohu2QHcIk/EJRXhG426FvqgSvd81HDm0Keb7aq+MMDYiFnHfH6LeHOUGT034HKc7vd/TXGfVva1VrB3fGRZEVW31GGktUG0CD7YipEHCAgoQcaxUBuzNAuaAeXdc1szk0OJ8wtLWDoS2Ur/PbxB1o6QtpNx8GbHLF+S7sngJiIeDiSbiFMXDgEe6VLpUQ85jZc5Go6DUSNWBl9/Erid4WqBK/Jjw3JbD8oCsehiHJhz5eEdOwSoOOEdPqRLPPlAopY8YWnzrS74TN6A7SekL5FKseYiT3hITfmiMihw8="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000602 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
