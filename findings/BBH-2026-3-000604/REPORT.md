# [BBH-2026-3-000604] S3 Low — Sealed (`SEI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `sei-protocol/sei-chain` (`v6.8.0`, commit `ffdd5766e4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000604` |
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
| **Plaintext Commitment (`SHA-256`)** | `ec7fa72992aeae7ad09b27bab3a2f21de8a410f3e0413a53a864807147ba02a1` |
| **Plaintext Size** | `3742` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000604",
  "key_id": "SEI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3742,
  "plaintext_sha256": "ec7fa72992aeae7ad09b27bab3a2f21de8a410f3e0413a53a864807147ba02a1",
  "salt_hex": "66ea4896ef7cf8fda6f59c0c2fd0c9a77e4a6b1b0cc82e21487b6d421b46ce23",
  "nonce_hex": "ec4220fcc68c63f093beb81f",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000604|2027-06-23T00:00:00Z|ec7fa72992aeae7ad09b27bab3a2f21de8a410f3e0413a53a864807147ba02a1",
  "ciphertext_b64": "yO1BqhxKx2JYj2I75H+oW45OUG2WiMDpYAGAib6luE38Sa10hcuxBhsxhXMNK6HjPmCY07uscDCV5rQFZ70rLaq2zblVVpH+bE40AGfD6Tj1P5Gvlz+YG8zBgrGBENl0KyIxvGmugtEg+V9LQrCwJzGoPcqbh3GUdrFQR/EOQ3OV/OiRDPP+n7318LHrO4HypViHhRPZpHd03CYTa28XBHvWG/22vEnLty0lznHhpEM+3doiHYQxKW8GrwX72TwziK/67uKReGfBzAc04Qhg5C/PrIxQfp62Bu3vF6BFCz26a8zTAjxMWLJYyzo3cJClm8eQrnmHZCmOL87KYtuzxke7Q0RfyopL9O3698kqAq4nDDEle1HsSfGoL+gmreJLYckn1VM1g5Ukk+NochKA6m5nAJ9RfCp1TPmC/oX/SLjtMPSAg6b3i+YJB+RJ8ibAaaEEbF1+DeXBq/xw0cZIxJMdZWNxef8zK749hyr2/OlD2ZRB1j/QvbzqyVxRbanJEoS8hmxGhxZJ5YTeVFWGqIsqmvcO05NWweAnKmiQf6id2zbBZllSkls03j0i5SR0O9FmELcPToUKGExUUAtScqL9gvVnvI1A0UNkh1agwUMni7hHGAt3m7AoEOGFg/TPR/nmAKWjMaMdJOTNNJ5UovAp4LINBMBUWi1udkiR0xanYJ2o7IRe2bBSkP1oUiKpr3vHwMG0XAdX3b1X4jaNW4WdhS4RQh14wfEiQQwlWLhKZG7SEYuWsL5iLa+yu0kso4N/69V+DAx/nkb4ffpRXeI63jX8tB/WEE508EV2lJlWDejpktvAuAxkxguvuqyT6Rh5YS49WpBCruabpFiADkvSFDC8jnDQj/tSoVSCwR+qMlvGzFKMPgUZjei+x6LevQRBSv+B0p3oYeeEuhU/17B0WXjP3jOjkYYz+nlYcsgTyV0ktJ2a2apP91GxRoiwsIWnP4cpB3n+t5r6UDGWekoo8Rc6RJdkDGKV8Xc0Vpn6I99Esaf6RuB/ZO5/XrTpCsjGttNBylbVSSrc8eon4CgeKV328+STZZLKGAzJ3Fs2MWbIbJZUNY5SUIXoMMVFBrcihmhjIKCiHp9bFbeUf9pru0CnsvLLl3P//weQHdWv1ZFFPOULzCijqr550/o6aM6e621dfrwh2RICeTM+YhT/JYP+ce1wdgCA3FtL7MQwOr8U8nhlWetF5t3wp0ZO+p1JgkCs2dmvINh3WTaNtXJ3ivhgJaDT5vmSAqSicSl8yzszfmoG8pBgojsrJmqFfhfckl9ijwqwLCUkjX/y9Oa0Bn5FP4BkvfCL2N0zWfFSZ1cYtfdfK3v9K6uSg+zdf+XZUf8oMDBURsmadb/4I7yJmjzHDDsIU6y6VegorXWGkXzuJpYdNXMnFeZoU5mrr+0+l05zaqQgPQuQRT93hclC+q6/NAQEiuLx94FRiw7AZrIWHFPl2dMwf04Mp2f8uNCLmE1G6woA+AbDG+GXavVq46gssoqJWOQ3SGzV9TPPEOV5sKR8lDoUxGz2zKTA7q5yOcYUw3LmXgXW7yShqWIJ8PTwdUfFPLyykjVWtskRwcIuJPymUazJcGD53f1JqaN8HK3vWgQDER3HpxmwRabRo4P0xMDyJVlkqJg3zNjpExHAIgMtWsGEsbH4rOszImKanCIyLzJWXgo7qzOBX+3WZ0D0Wl9SzJFWHHka6gSi+t/MdrTVSu8omWvWfo43QERYnfk+42D4YEbYW3nzm6J8U6y8i6CjRjhu8jPlvO+qv9V+fBVhJazw+Z1eVANW3dcqkr5TiwUpdGm6NC5j/YUlNCplLTIBF+kHnZW9edvcTJjPRFBNMpmkDVYt0d0BFXXqAigE+qDsIx/4Sm9U9WhEwcywv9rsEaPO29ePd+9GtjtqnKZegFT9A2bTgtfqrWAckuSnAP2GrT8F2WRBHjR1YYzoxn4mGH8o/tCrPJg0pHk0rsBxkGlwnwJlp/VTNtnjrhl8Zd7hZgwyg3IinUH2H6t4CBQZewtYGOzcQJZ8j0lv5fqchWF0nMmnaUqmCdhiKiZak7CkhHN6mnBGUptRr204jWAvNEg6VV/gDpXO6vP6MKnDxLS9bLyv0S/JV2IU1SRxukUq0d9MWbqVPD5n8seKzEdoW8tzXnjqn4wzfCB7CXYLXOLi7kEsoPVgF+oBGaRG4KtvgxXDUawsQ6L5+QiaZae85BacJwdhw5ot6fKwFT3MiSO2Ee3ig3w7NMaT+zcwHC/NEPNkM+P9Qc80BQSt51ucLX/yRWV0CZ+qA85RnMdevlJxQrZhqR79gcF7C3uBLBhXXb82G/vGu76FuEdq5cYtITSN/gyUFBT9A5uIr1L0po4peMYRysYYNhB/TEBjJmDadmW+j7WN1owelC3erf5HIBq0hjDmNd48e/DKN3WyKxLTagbNQvi3PvX/wcrgS5BNYS31WjnlrjgbcMZWeGa//2Zi4HFG8nZ7Imkha5h0nFDS/OW5nFeN15VPnwdzkuvd7nyLkSXDEnGc3GF0QWfgPxtPEycZY1wzg8N8NK7YelFB70QBF+Ag2t18uumUpJQHTzSkdEHXaMZaap+7gbPQeA0w/Wo7mr9PEdrzxUFzNMmVUs6QOOnb7I0jI37SnpLTAY6tRUrp5RZ/qbCdira2DW9of9eXsM9xjLFwbZPq5AXzZ69ORbOpHnFH+R/jCh48JPaqQ/si710lEBWov1ISlLxn4oBV+RBBHGBVy7zeugpYV7QU5Sb74Lot7ybBBa7AqUOTNzEXV0llPMzWaSwX7gQEXF9yfx7vzo7VTWGiSHfIfTdLkFVplg4e5xxEuwsRXTXp8mmZ5WVtq2tNn2ToAOrXWqujZK6ogRKm+N7B1nnAzE8Cymzt/dsbnr7F0Rnz5UaS5LIlnGVPK2fbOUf92dDsrIt23WNWEAbAceB5FgaMRyUWD6oWTZCo4p05TZ6m8zVzP05+BJ08WckIcqPrtV9cUWn0pQg7il+K14iyfyO72MtOndstvfDG617zmzwR+S4N/tmxRmX/co4C6670Sqk0oztpgZspVxXkAFkJwkm7fSo4rU2IuJLry6NquJtZtFOZ1K7fUBIcF32X8V2QF7Jml07ZYSSuYr+o04QYQ/arSu+1WDRajoy2T02/rh+r/6zWYovJTpq2U3a1kloeZHaeThs3Fja0YHRiE7egb5yyQO3c+FS5RUmTbBLll3kmbXalnKIbl2xGzypnfUreNfuzG+Xy0bWpj54kIuqa+Kr8Q2dt7PsRInqSI0WqWGqkSOv0c4MB6MlC+jfCC/7jRjr4HfH1LHbTC5WA2hhJPLfCgGiqh2pbIwTgR7vU4l5JBZ1zawXHpFoVvR5h3LpgKmj35aMVRmQ/J9SxRRwrTVvU/1ThoRxeu2LHaW7amIhSCr/jD9J1Pg5BFIA4Vl8J+xu/1DQ5jrrn7AWOFo9c4AqeSU6Ec2of0xQr71ep5NbfFuytQePbsrs4wzDv0Cyw/4GaBEPKDOoB7yqrbc0VukUR03qSTjVlCpkl/5rpS79AjYhHup8KdcA4dNclXfezMv8nZuwYa5P/ftR80i5RpIwWpicxkU13C6SvFf4ZIYI2dL2sXBxFPT/t2V52OgAtCP/nQz90whl9qyXAW9urdXsmyFZlMPTLAzfmBZPh2TdIQ/4IoLlQqCZZ7nBvmaXQnRzAikdHUSFL3SyEksX/y89I9J28wpvfWxOAF6WsnEcEBaqB3TIPAcPTcbdJ/zbqZAAoTiYA1t8IAJexmx/8rlWQo3u9Jo9bAbeA1zGIMTFEVZO0IHRhPUrRIKGFoYuiiyP37xhmIi9i5wyfVrfLljFU1tyrb3qpVGdDUC8TwlQQNu+R7shwx8EMvqPoq2sy3jhuU1yYPGur0FzESqYPoPGqt75lHnX41Yc9AtbtulnPWtx/qJiKrnPK+qcSEu+pyNdxAYDtChVCuQ+FAqH7FAzXml/tfTppQunCGeZyrBI1Ad/8BncKqBtEwIhRrCAQrSisHy00ixvn7U9mdjc5Xr7P9fknnYWmsfTHlD1aZhZy+2AUI0PuD+6jMz2bCD3wA/f8Qmm6eZABTIRxBnDJqsekvjTzDE/TgynUYmtbLAniGREMSO22uDOyOmwNTTtusxuxUptHXuUArdbDfOwNGcgZRpodTEYXL0HV4MzoU6upgY6boBi5JM/26jdAMGqkYNDaijBGNjXgr8F+JqV5r/UKNfE//Mp+MeFlUw841LaypNCbCQAi0UykoSprqgqEOSVnGSj+y3VY5KstXshEwzebMw1dQLaVgSlPBgXITSPxBxBK4zLPvQ4CMqv5yXFBhyDXVegmfCDZN+xuaCWtvOE6W7Tsp42I7juExULRj4lOMkFu5gmHv5aiFch2VRl2ZUH1kXtuhGYm/mBAhflzswdmKUtneqYqTJNQAzJx1QQd3pqJlQYnxKnQS69yK2bQ8T3gq6ZH69lwX0+0Pij48pSreRHxgz67p0UqdxjmHvfeYZ0myPIVg1C7cZ2v1jADBspNS6Dc8oMLTZMNSz/baWAc2OFlpLlorutnlj3H+WaQYMBOlPb5A42Ty+6swh9wh6eJRahkh3dc27gmKwCAbPBp+stpWxMVSB7tHeNr5W+TQOhLwY/IOkSpPxu/6DiTngQyak+lUjangMFckbrVBLfP4q461B2NAYbci7bKVgmmdu07LIgIWiUbOQNOjTHGTrkJDguVnisdLWXPtJZxd/aPZvH2qrEGvMuOpO7mqv53ubEbD2K9OFIyclPzrXWU7eJK/bhKmFZBKRRiVe8a1xNZZ8Jh2gjo3Wv4HBjsUSGc87UGX614pS7WbTMDxNekXVGP+B5C/Wo09EQAHLQi+WQ+6BUqoSfVOn6FdPWvKe0q/xHe8PNktpgoeadpzRU/JnRBOhLRECqmOaZnRpZQJMDBgJ4Dwh/eqB+MxYRo+aK22y0WI8Nhsi7USbpY4ZboAh+89TYoykWlYYjBWKzUyVFAvnTDdCt7WZpl0SHhpdw9REtRaP8="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000604 --key-hex <256-hex-char-SEI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```
