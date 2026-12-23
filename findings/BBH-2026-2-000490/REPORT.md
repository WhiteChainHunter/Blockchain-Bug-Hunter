# [BBH-2026-2-000490] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000490` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) |
| **Pinned Commit** | `2607c4629fe3eddad4e957247c6955358fc96e04` (`v2.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-v596-xhgr-7pg9](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `KASPA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `756d3c616c092fc438b50751f6db7332d1df10e606d9bfa333060d4e173d76f4` |
| **Plaintext Size** | `3384` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000490",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3384,
  "plaintext_sha256": "756d3c616c092fc438b50751f6db7332d1df10e606d9bfa333060d4e173d76f4",
  "salt_hex": "27ce16663e029bc307229364c0c4c6a1ff4b90e8ef8708301a6c271f3fb48152",
  "nonce_hex": "71817339fcf0c0b7b881c83d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000490|2027-06-23T00:00:00Z|756d3c616c092fc438b50751f6db7332d1df10e606d9bfa333060d4e173d76f4",
  "ciphertext_b64": "EXGf48RqLKHXfzzBaxdxhfIkHtoqAHCZjJj2pG7YVUfLQTG2VOTcUAn4szVOFG/z8On4bmw7VHcqWjcWEHbAKr8Zo6nI/9eCviiK5kCRjLt+BZUD6aZtRU/kzgRrMZKmW5GZM5w7b4jBUbX/4lT6HVSJa9UbeuoSjnO6ytQSpFscNIexm52DfWMQdCcvh/VND1lGZqVFvh6AIgnb8sCy2dzbnbt9n8Yg4sQlqFvkqiFBOrJf1FL6/UmssXCESRrcdiBqepOmLNaTT4GndNf9Ij5XZQ483H4qEM97KB0475bdFV7kvZ42WZzxjF5ghke3BOOgMlKVfA2tIFauejTUhsaacxMjNaNOS54jQZCqvgeKxMmH2iuT/a9COsqPe+nlZsaKhp3EUa3ntMfICcG3HqHCaEguUP9T2Z+iWTkUqogp+eesEiAV5Q2u81DxYMgQnfZWcgWI0xej6OZlGGb9/NnuMpkHhU7I96d9WkumxUYmdcdN1pRFEXu1Om/f3Yso+htF4fd2x+x/2Dm5I6B1qFRqRcrXnWkRjWRRO8O6v208GUi0jfSjpnbyeEkQsZUeSPg6CYOIoF+e2T0Zo6BjZBaDLf3oHoa7Os0AeLarheIiSp7LikIg7SNYEq5BKm7bL7v5PxzyzQ0+5cDRmciU9tb3jZt/v+f5VwMP6ZATt9kyEQFhJYLg+1uX56Qy5o2cnwsGLcj7pFN8185611DFiU5+Lmoo1k1WQ6td72QkixrKbjp+iEWY8KApwDP3chd9x9/bijjnMhUe3uTHy865uAsGwAVqRB1US0YIc8oys8B5l6kIYKWssehtlCSRjhlr49xWiHEOtoEt2AMTnG5NeG1ymVuor5KWaEx18o+yhgjDb2XWdofxTNgYZiQduY5hXphyMMstOC2xlicFqdDGSp3N5qacDNxZfxpBrHeExo0cHifZ+my28ppFDX1duJPKg+wvc+kWPQlVa5TM83dhed3o7216Rq6CGwI8nAGJIU2p14/91Emcfbk7D1LjSxp0O6uVhTf8Ob8QktbBpSpAAIJ4AJTcgqRIuLmBU1QuX1AH9g+rcC4A+2Byg9fUOoPb2u3TbU8cjVHPd3J0mEu2u2n+N0AwCgS2H5NOyfYtRTJ5u7UGFJ1iMnZ+mgWE+qJT/6U+HilPxVE7XMDiRyxyq65fb+wZtKWoL+5SargezNmEMgGIJWbHk0Spi7WzvPm7Svj8w/m18p5hU0bi/1gWI0VlBa/26/6/AU/nOJAErilJ8VAcOIgKF8HFPrw83IzEpZ1E55dBNpdoLf5GmDLhlWQ/PQX5u/JtKUCmzNnW+Ig3+PPABuW0LTLSKameJ8h5s+l2eSRH9n/OFjHmc3sj+kiEjezsmSPzM6DVN8Tg+TPaubX0mOnUMUv10W0RmSTq+tjcb1Wo6ra/zk8pvt+hk+7bzx0HvqlUOkobX1BEhpsoKeip5eax1mRHTyFG7FPns/I4LkQGK6tgwqmVRV+yJK9C8dn6daw6Ku8TK1T5I/b0AesttOYpQFRaPFSZ9wllgL+vE8589BTn1gB4WuFtpwViG6kjOEfx+oKxhzKJoLuLFDfnsijVzW8w5ANRQiMQXsnnXk7qEIbB/7OOzpVH9UPapXiENtrQBTUKMWkdCImPH5pAQfFDESGVd+OxSgfrOmos6V5TNJRYk1+t0bTY15wjR+O2A0+8n27v+dhR8K876R46zSuzHkhbmr1vLJybAI2dr9X2gqq6RXuWk3WswSul/6f9YR1CmVIJrKNIraSQ/hHnOGDUcrJ5CJTGCkdPfL+ArdWd2uebMZBQ9zPXCXu0kXd7VbHvkXaKYemCK/ye15FH5QE80LdTk2hj4lPki/Rl0YBOicHmWCIK1GVUBnCGG+sOZkEnBKIiRFFqmCwJNrCLYCbg8tWBGiHyysKnujFG89AQydStWmn4kPS54kIUmiFV3tVXhMnjEpgnmmJO44z/pMKSsiIimU1nZTmtYEtLDGfUJdIgletAbEuw+bC7vufs2pEg5vg9GdDMG1M1KdpVwJq7ZyZKDK1FIh45liEqDLe0yMOth0Rv/+hsClHnDgWW0TtorvvqxrPBF33hXxgxzb/KLmmVlZYIrL33pzIuGLDmFcghknsZ1lO2fdA2MWgKXmQQ4p17CIoBpQf0l8grLLuCHvsEIsDoWlFrIQ7AqXysWcjCHqAOYGj0Enwo5K/ofFJRdcpkdDZCKMvw6Ow3byDRoZ0uhh/91neyUORQRsmbCXffjpjdWCBEMFLch4Q5bx2u2dTAOIpfOS6fXDRD0ktj/5x9SlhSleHMglGHDVtRCfjObd7hOW5LwZY1TJkE8XhJraBCW8UTGKhhQOkLg55QEDHPg8A8JsudHnhYIWowxdxZqvs/eDOPgbHkZa3n3lLqz4E21obdVBu+YqHo91scb8yjw8zBb1n8SP7v3k8Ff5svyZP2AgcqyjgKkwxfaClR96iJqmATr/h5smknUXSBe32qxpder+KTVoMvVR1/ADXdijjBD9exo3r5HiYMecn8WAW4PzM8PASnpENqXSVkpO4gk3UROuiBsyxfZEFFMJhoSSaGsO9aIayedyEtjl8jAVAAu+vq4qhDi4/SDh/Mu81ImOPh5IRsKwA9LQplhyUufaw02/FAq339eM1Lcw0y8tdx8Gq0hLODGjyV7naP/GK1j7f0cbk3peeKi+tZnthaEC+yC4nziqFUleB84f4kasKZXRO/4jem/3FWEQKs8uO2UANY+JYmnvL3QCULnb65qU296gNl46nHo4kkk8yS5/lne9LpNpx3wEfDbcSSS9Ckh1TjQ+opOWo1Y++XyiwRQ9L7XzdqzI/aiz4xtzHiO/ck14RXi/QXOQI1GCMa3UUlopgBJqdUfYXLTGz+icAny0x4nP9Zzb2Wk1g6XfqC/HORIMeBnkaw3pJ1WGVU6GOs0qClsx7Us0gyVfbOBDirpd87XIOMtsqlqtMNBaAm+1udVegGDhJivHZMr7ghxkpyUOQ4iYs1wXNxR8CTFLLGQSF9yNO+jqW12LhG2W9J9KilM84KG2FPCCvjWCRAVCXskNoOtnCvCwQVC82aj9aOADtWcf8LCl4umCtu6jM/3vbHrrqqgcsoce9MuY/39+KPGNJmSTY2a49kaoPunP9L0OzoEHg6U4sLsLeb30NhvPGEkRRBfQsTPR8ukrP0Idn/GlNoXCbQ6RM5HxGHvdLbvTZ7JsUcWixTNvR95lCqj+3ISnCh18JSfu90BY9DAu+sacsAPoqBDOj++4HtQrK4AAjtpGWAybMekjQtaWiVzO5dZ6HpmJxuZbJHgqb2kIZ8Rdmz3UZ+v4mS4hfeoJPjrA7lSw2FvdMCjRDPB4RFkG8I2gOl79TdADwWKMmyZ9h091nC1JE98OJTpV7We+P4TxZU1chZ6V7pDP2N6krfoE5tGfuJufrAd8vMnNIRtQEP4JPvcFDewa64oiKKxVbWf33jK1E2Su3M/cBcquHuocnICWTujS+Ry83ZhfzeV4gLZhxLODRNnWa8w1mH/99io9vJDuhOOBytlSoLYmRNRQWxJ/a/l6I/O8rW9F7KNpl+kpFfJWWlt9bHMP2zPHhMapVBobfPCg9QLJqH1WwcIakna2YzunDscMZ7mkBmIQGN6tv4Fm/u7fPnme1wkw4Dz9BndYmvHDLsb5w/0Z/a2XrymidP+71Z5jreMOnrrNMrkYAl9fypQXA5XCv3cd87IMvxmwhtw+x0sigB5FAWuuCcp2impnN28B1kG2LT5RbT8orMoBHBYnxIkFt5YNx1M4lLqp56k7LEXpv2l4tgnxVX+ej9Lc2dqcY7GzacNiqTOTDtnlqb2brKo3KRiwpR7KDLyrlPW9wUvB19vOfbBu9ki5drUlxHJnQxfgWv6zBzv/4HGyNwWKKWS2dR5GFN/F1vA8iP5SwySpkkWrVP7eHjAY+TRB78oubKZBptEalo2i/hPeXqV9/gPm4+p0sQuUgsc1Z8Q4p5vBZzOOKbFD+wNFQCyrkfNHMcUOpCgo+BDvv9BtkVZqealQ2VErkxjcjDH+LEmS4orhTKdhJhviBQD9OjxCBAjZg/VAMv9DVJat1imtk2Gbamn+vPuMk+gs+VtKvo3JNzg0FCdVAXTmjR/+B4yWq+5+QH0+52Wdx5+Bjb6pc8TKgL7wSJDWEMazOjzy3n6OWchyVuzrIBCt+aQM6E6Hic5UTSJ3jkc34zhDedNsqh9xWCkf80BpYOeMgx9R33DDFAEV+4dfQhKI9qfhtHnujmCMi6UMItekibwCkZFXTDUX04ZHRtX+9QHPdipFbRh3o0wjoUtVyu3MN7eUebyMtJ0CzGHWD5TtyVF00C6oPIY6j6uQYSWn1dHrTf9v/qSxOnRZ+10Kmydc8xTQ+e1GJlfjo4occI9ZbXfePK1sd0YQUeTCLspx4+Xxz78GyexMr2M82TcvhOyg+h4DDEpYRbeGu0k9vxE45eLWMkRAMWGOp39bAFCOcIbbzzqZb1nZOi8NQlgsCWlUeLwEzq6SWATt2WvER10w=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000490 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```
