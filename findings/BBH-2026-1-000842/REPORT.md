# [BBH-2026-1-000842] S1 High — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000842` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [neuralblockco/neuralblock](https://github.com/neuralblockco/neuralblock) |
| **Pinned Commit** | `c09b93f5d7b46a059f5933cfaad98afa4572c2c4` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:17Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([neuralblockco/neuralblock#9](https://github.com/neuralblockco/neuralblock/issues/9); PVR disabled on target repo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEU-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `47c98d23f1b721ed4cf7c752e10ca4b9e3ae84a7e6f7138bc856cf6a915e8ea7` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `743e57c14d0585a949a42e13814047fcbf52927a08c2fa27f5dc4b3662647a3b` |
| **Plaintext Size** | `3280` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000842",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3280,
  "plaintext_sha256": "743e57c14d0585a949a42e13814047fcbf52927a08c2fa27f5dc4b3662647a3b",
  "salt_hex": "91ace18c26e4531d18d1509cfd9f2110110dc3ea0c3f2d1d91705658654cb687",
  "nonce_hex": "948e95814205989951f0bc02",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000842|2027-01-07T00:00:00Z|743e57c14d0585a949a42e13814047fcbf52927a08c2fa27f5dc4b3662647a3b",
  "ciphertext_b64": "pNwiWeTC6V1VPsxOa4xwlVqie8jDQ3DdvfY6H+Es6dwtw+iFTS//az8aSFNUv4N9+BASFUtFl+l2qmldfOqX5MVX3dWwRLW1Dfg3iKjflHM1N7cdDyL79GThXS6vBs5y3WgNGbXTT5kBqJ26jbZZ3FaYFcyF1kDWPr9z7oW0k+Sc93AgK1OTmJ3anLJaYXcl5fegviXA/D8ct+CFVTK5Rf2qfwoJ09UrXK3fLPlSygmCMdOQyp3DwVkDnWgzYp2IaYsSUFTGuP5IGx71wyVK105C+FKCk8wptzF741cLXyjyOKkKxP80KutpNYmI4qUTGfUvhMBvnA/7fR1n09KcoQntwu2Lx0PqF6yDcHBAftQBnhLSDqOlvZGHfM29Go1p4XD6onY7FTkAzTgF5Uz6amor2raSfKjAD9GI5bv2WOj7kCVwDGX9WkWFE7JEqJ8IueCcnXyVjK7K6FfAwPFe7os/0LkFlXrym0I0qOZXjGwSorDUdomZayIGQ9TWbEPwJqUUcc7TPYbqF8N+I1t2s+dmDrkm03zop4yFP6sOqryBhrYBfD/RM2EKTFnGVpdZZU+XFeK4ByfvuXxfsEZykxSjbUsxLHuIm7iR7Csgf11BXTREqawz8XUdtyT3cu4NjmZB9EnPEwulKDEFcsv6FhYQk7cXGqWMHj+nEm32xaE8NPt+QEHBUozf3LKhIBZ4QpngnC8SuM1fYb/Ea776AgW4+H0mtXUqxDOFp+6z7F6t7c5FqgxGESGg/NwYjKM0VNqyg+3IWk2p5hXw5baI0kHLOpE3y7f8pTbtF0ejxY6lpFSLNJM+2EayEOE0vB4Wh4fQF2W/EaRFUN16LDB+3DLL/OhKqwfTf0GcbY430xyMyn0W0V85uxzt62Sc0s5E6zDe6CXmHtcWqnlZKBpz5vdP5+K3J9o0Q+ooS9s3aSkrPIXNLTSqBc3gMeuLh8qbXToS+Ku1oQdknQABhJmRiO7uLmcIxjgA9sF8N1l/P6KuVMfkjmoXdgBxfMkqKjDAEnIhYal2eH3NFF9X+UYcicBzHcpk7wC3PWwnb6ZhxZpjokc9G26zhBdk8TkH1UnRTRJ6EU/tZrto9iZpyz7UPuC9nWAAiXAuckbkFSX1XQ+gHYyxV9N5sC92rjXCx5ndbaIBeRm9YW5JDBkhNeqEi4UVrkG1wK9AqIwmv3Ckm5u7ycdiKSmWt0B8gO64I3XP9vDsOuKRTFoiSQjmMr8Q0xGr1saeR0PwXyuOKKNfnCVMwKWh7RUW77MSj36dUUrQjX9DYuaqm8eXW9QUj4Z3VLbnL2ZKt3YZAdWUjEz6+FmuGjZXAeaM5jtnfS1HGB4cXnepD7iW3vWF+jQXWXNysR6CEniV9faBvjFbyCc9B3TOI8tx5W2KDV+rjYqEjC/4KgTMw5ucIpAKB7K7eEI27TXQXGTUVMUn/kUvOTfWYrbkxWXNrpxj45I2OUm+cBoESemQ3TdKb+jDZsLfg3GTzldSUafxoGfeH6DqNJEfpB+bfJuZ1ZpDqMCd9b+yyHhl0yDKtICpN9LEQalXhZI/Z6GWIw3nEAeq2KsA1+uH9S8iZmV+7L95G0aibuW0tF0l05t6vDNLulTWtsqQXvJ1tAEKQRaAB8oI60N3kkvsEOIVzenoT2pfS3deU0GMAPg86v47O5zonfi2BFuSAmFWXQFDLfGv/UpZZDu6yaEeGXQ4Rnl7Vf24Z8cvEiyqaWgPm6CQBwNvE9ie+EGGtxa1lH3AsnKVM+Km3cggG4rDTVnrWcT1ztq1f8EHQsyPtC5rmyOGr/YmL6IovYBPAX54JxbdrS+HEQ5pDCQanzLDq1+FMuaZNPrn4Y03S4JT0uQxvIHCmDkZUMr1ZPdxTcSQWWElDiQmqsEO+IxDXiXX9IzaSX9e6Gw9Cskr91UXcUHckouA+re7qqlHrx3hM3t97NcIKYXAILyyplO8+5czRodjySyowmho28iauGJRcvt3hnLpiDsqMJ7hCVM9xlPAp/ajcmvmq6I6EzuTCfJB1ZrzziZHCVnMc31cOszCshlaKMjKdE0nCquVX9/+eOshlw+VF0e1lGKNpodkOnIMmufrzsCRuA+eJZT5adUsIqb3Tg1KpwEYbF1+Mq8/oRJAvnc9VKIzDYp/MbOCstd+AIGxjLsda4SlwW7/Jcrzt2ZiSXnMthztbKpqR+04zK0a1VYuLLCTt5/nyKmqsPkt8qXFrOO2dxP/2JvEDsn+0q8B7jEijKTQwTliDZ7rFRAwKeEeG31ogB4K+g3bDTa9YTpFkgNK8b5xgw+HD63wgXekNHekELmOCC8oKTfxdn6m7I9xPbyUBfU/Uhm+hA6VT6jaxqTAc3IlSew6XmS8dfm5jYUXalPafIHE8KRmaZbgU4rF34fKVYlogtFdPX/s08dNg8ZvHsAJ4YdrYS8obnE5kMNVj0CDYWZVeU1DPpAlfWZrSNM5B/nqedcePXkEM9AbLDvYbUKMKT5Qx1cuE5KfGza7LsF6+YKfoIsg+fhg9eDUsiZl3I2RjeqSdsB9abqcVlfvpgTq97ieWIDwb0fD3jmCs4Xfa4wKpodj7p4c2zgClyn8nsM5jipLGQ5FdqMcJdx+XXqqVK+YfIvgLzdoNgoIWCtst01CE1JlTEbyYlJVLiSMdcFa7DOcdfp2uYQFR5LyNTngkFXaFZtObP6v1ch5TaazK3AFmq8/jSlHdgvgBHJhWUBaiIOfCNtopC25KSqfJy+f1tJKUaE39YM8vtG+dCk4HojjLZMEvtyc2q9VTrpMaMaIgyg2jUEl5IRi9fjz3435Y3wAHcogPItNAC2JV53cUoxopcUnhBxdWyjVZWevkdhPADAQnkX25WWR7AjICaHLe+aHlpg3+ra7CDZWQqR1c7LGi3jcw0qoB99Mwcljh6S3nIPdFB0bcrMXzdh3Ru45tN+Fxzf/aWQ9DHm4S7Ytg4AJzH+XON7Im8c2yTPoV0pXa7gYSo1nw1gkbRFAZ8YyYv/zNhv+C8IW5CjFiAt7ORUOGdjHCo2Io6Q+wNMwnVIQDtJ5XSr11FrBdPQxfdK3UyaV/lZ6v90lH3jNIPKT/ul5KNG1OK0+ovGdOTeLIYxSwMzItpUS2nxtH3Nt5hASCLoESYg0BmhKyQibSFbCbpctm5nTHRFeaK2eOEm0OkL4trva0M0neD02C2bijP6ykgFWpwrcUA82SgRtrKAwaJiqkExcjwzas/+XMQS3agFpkkTcZI/Jd7PupVpzUqHeYfeUUdKkamUKRPlO5OepNBrzYx4f2SZm6+/vrsOYcS41NRqzjQMLeqtk2XQuDAR4HvWoN9LlkcwAHxGdeJHUbbglXuO1EMCzPl2AJ5hcj+9dmhMmOqOLhnMcS30D8kYRo+MfT/KIXeVDIiqczpqj7ICWTw18EohIgwKBvLs2fRcKMLXa5xDcYo+XkDoAaRXxyUM4mHXJXmLKosatDRa9AhsHLjUe3/q81gZljbUQ/oP5z6bJApdFFoaQfyVLeHwioqw8jAlg7schc8VQEeP/m5C6MyIeIzYX1zOq/u7H0XNJj008FmvR3QO5sADLHcY4OKqPm9thLFAUM98STtdWR6BP9m0zL742cX0OvjZX+IBI3Igc0iiJFC1gwtFQU6/9oGE7KVsC8UPPoHfa/5+QxCm0fc5aDDeeNINNjL0DJlzFIB+MzgLxpSAJtNv+QOm3vpe4EzQb9AMA7P7NCSjBdBDm2pB+Tnd3n10lbMh92ouJuApPgRtkOLezVfdRFnHDZPBGd0u49erm6TEAGzBU9zk1ePZKjFQmPEt33uLAx5o8bT5t6/37U8zHe6M8AhE3w4PKyZp5NLcY9KgqAXHuJIQR2qF8Y4NG69SNVtHfmLVzNUt6Bk7LqIWbXzd2D/ueiI1dZ+E9ZnQmSl5IG3rPACx4fDSg01vNbXcXxY1OWs003L63jI3EB+wQkNoKdqp8y6u+jNLbI+qaTzIQ0blj/ShVpwlvFnxh9meCPz/vxaROaVu279HaoQ1TkjQg2/1Z377LJWtYjHSFxofvSpPcbJzWg/hi4n7y4D5d6ulUHF43H+vUWOmdzhcMq+WqByDolnSOIYwjMsjKLjw301ZxG7gU9wYL+msaDbTA8EC9Bemzfv7dPPybT5CRKiLi1RbrDFaURq0Wu54heuoo4VZsvKUKnKHQz2pFBrDYuTh+VrR9ezdPBfXi3jAE54SL50kgotIJLiRqgPPKSvHNRlIYu2s0Qjxc6KGPKulOGDkVWDGTFDejHr62LnnxpEjVSab3ekru0zPBnjS5aOn9XJtamp4eeqB+dCB+3rSbJ6/aeQHW3f59a2TBWUwnP3k65IyZzUwCV3yED0o+wq0KazY8jxY9cZpHR7AjbVWS/oeuDq0b8vyqACsJxos="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000842 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
