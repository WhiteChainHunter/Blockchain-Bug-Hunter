# [BBH-2026-2-000535] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000535` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `AVL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9e0a19d22f21c3035ff431fa15b7658eb762f01bced00ca5e23da79751486adf` |
| **Plaintext Size** | `1797` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000535",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1797,
  "plaintext_sha256": "9e0a19d22f21c3035ff431fa15b7658eb762f01bced00ca5e23da79751486adf",
  "salt_hex": "e8c0cc1d0cc08198a6fcf4f101cac1ee824e4ba39f0c1c970df2745f1273601e",
  "nonce_hex": "f64f38daa3c4d9db7c9d3b5d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000535|2027-06-23T00:00:00Z|9e0a19d22f21c3035ff431fa15b7658eb762f01bced00ca5e23da79751486adf",
  "ciphertext_b64": "UB2X9q/IzvP/MSKQN6fF3EZ8yhK+Iy06c1xfo2WFo3hwhb+O25fkuB09el0ip5HdRpfVe0lXgZUXn24EmKTZsG+F3D1zdmMLY1vWkapK/XcQ0nBoE1YkjhAO/rZ/sNz/FbW6aGX75mNJDe25Ps0saMTnPsS3nBWreNuYC9XXMyxLqVUEJvy2F57jLL8rB62Cf0gyrRNLv3PAF6rBJwalq2Vp+ccFc/QV2Q+QQlj3edHT6x+ZMiJzVZQxXO6BcoMC6VldPbUa/N2nCQ3MI9DeGD4yDsxnMT/byoDykveGow0O2b2aAIeIwX3vbQzVD/FpvsY5QvtN6vDvDiMS9L0jutX4tKd0ay4X6+S9KTKdYUMAV5u9ndr1Y6r3JjDCATA6FrZ5q08I/ZyRIO0hoCZ0cDGDLIAXvmw3B+NfZ3IJwS5UV0GreB3QRNTR3Qgt668NZ/DLBPXoPE7nr7N5WbnJish981VECkoDIPwcJHyFnnwG10J4+dJPDDX2vuFZss6vVTUmgztrvW/UepjIIUC1W+A6a5lG60KyuaHBNfRRbhyjaGOMzjI0QckD4C+/jwuzEzvqVUeEaeMYCZo5XJ1Z4cnfk9H7Uw2NF2LCjH9Bee+8Bt6beTTwhRqRiIT+hr/OdzMMKxJBxyvY9b3F7P1DsuGcwxMwkGeJExcDLCrFgTcZr5BSK+pVz/0f8d/L13/ty8CxPN015xEZiEAgYsyG10nfPsj5EPmTBKZ7IgvrAm66WROxW8bSNRD4cfBAKV1ZXunzKecHYt3Jpx8iFRYGmHtoWkytWCCcohActwvkVeKlab5WQqs6ojg+qtx/sdZgMhZoGSNeE7h5ovkxzyb+ZMAp1Xuf1DsVbM4j3eXZaJPKYwi9puTow/EVCOQy8nCEGToxyxEevbGgpMu9PTDAW1PUebuEwUnFIEDJ2338YUluw13zcFzbWXHo8yQ0KfkX4PvbApMmLLVfV9FXc51C3EmWJGbOjlVWWq6NPWc9HokCVMYDVDdXJu2tOuZb3TFQP6ZBTYFj20zkFd++f13QG6BPv9SakDFG5ohDKx5+nqn9EvymIMAzE9OO/WK/C9JIYvLAwU03j5bsUuycRXaf6L9oT8pjTi4EMo7xSn0g8FmOI2H1dtb0gnOL5QjljY3QoLaYYnmdX3+PqZhdiCDeMUV/uA2yn8zP0EPtTr7PrJJS7ws9xk6HwHep3G7SOMYJSuSTe7SAJARuty8R/179eJlNlPXKTOtkCAEKqywXWvb2MAQ4dOV8gRm6O7bR5gVoOLBnL7BDL1mBNkkaQLa9gIF9mb36vuorK+BM+fA7wOfFdjfSGOYITet1ZfVhRvf7VAE1aaGbDTKZ3iFCDUNzkYr3WT+H3PW5DFrFA95uc2AaxS6Ztzw6Dx/8l+q8WuFhRXZzx96fSHDO4HQ9zIkdsCINkyaheTYrGGUeTUh06OJT1s00pQeXMUKf9zLXcNuGfWJZpI5pCfrAnmhf+zEkVYJASyOfc67Y67U/K1IRqUNDhTHMjziLEe0icoWM6DeArawNGw5LzY8AXHb4Bvvp0y0X97xlaYZFGEkiIvBVfUiu1YFFjMAI9Jv/n5UUCyc8EGsbxqoSI6NnQ2370QuWnsk9yEEC6gN5uoQ124IIgZeJF5YTrcgtapUoWcH7WWEfYMkkTNiS4V1/1N8ZPTHjI9oWDBP1OaFV3iWOsk5iT/5TtmyRplN8L/ALYeE8duZm4SaKajTQ2SCpnqren5dqOdHEz+TJltnjPNErYL7P5I7TBtmPJKvZGCVAoT2n5fq3UMwbs3i8byqbtV6Fc4SApyc5O1j21/u1ZRR4Hal3P3A9iwqRzX6wbvxffSLtSk35sSRHY8+0YTWwyj7NfQm1UHY6jHlsXFuyR35z4TQA9kcoFJgNLhJVifsJyv0+j0VSW5Z1cwHYHSW5yz5k89U5hr8GG7NCqo4+uH637jRAhjDeJLFWljv/peXIOKwq0LnFakXJcmu0a132RyRPdrbrRSV+6H50aOH24jX09vDyN7aOiWQm1z+50F12Eg/i/drCWKn4+fsHfFjzBORUZcRrc0on/MIuzTdrIf6DwEcR+0P3TMtZAZybRS24uCvt83+NFqATigo9oaPUA3T0R39p2mu+1a98EwDgAg7SaZPFIZP0z8PfiqdnfyEziv9BOynDu5kZYX965NvVwX26uc3sZXwrj8CwWFm9DhxSeL/l6Re5sBtGy+D6E2OzIlrrKnhaA5W8klTUPpnItpnVUOfDjkItL66uC4RRDUNP5WE/jxHx6R84Ou40ewpm3QJY9bPxJDzWUq2g7IlYnRSAGeqTXjS7olgBVAmK//p0/N4/eU+RD/0rdJch4FZrsEXw0L67jEd0HKhTRzQu53vSdI/6+zw5XsP90/7iw0RVjZal4hGF1YSZyA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000535 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```
