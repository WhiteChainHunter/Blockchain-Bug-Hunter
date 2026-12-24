# [BBH-2026-2-001015] S2 Medium — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001015` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `06d5bf7fc65463a40e8255540ea9f40fc4794e9739424dd67385785af4a63994` |
| **Plaintext Size** | `1264` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001015",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1264,
  "plaintext_sha256": "06d5bf7fc65463a40e8255540ea9f40fc4794e9739424dd67385785af4a63994",
  "salt_hex": "0d1004656a6faca66042557bc5bf53292d0e336812d2d79c2f80cb1d31762463",
  "nonce_hex": "afeb22f281410c622c58fa2f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001015|2027-01-24T00:00:00Z|06d5bf7fc65463a40e8255540ea9f40fc4794e9739424dd67385785af4a63994",
  "ciphertext_b64": "/zbKT/FaHkbWuhGSOhyXA7mLc4vHPFf9zpZzXbdEY/91KfdUv8dvT51untxaTEP1Wb/R3GKg+/W4EwUcRieMZwl2pLCsFYOME4xRk5ymXtACGdJ4Ob4If6JNS00ECK8dTtwxAa39B2sC8xY2DQZx4fHwl3tWlCkHEL4O7QaJebqGK6+lhak1L++n6DIF9KUwOMDpMSbmChYx7riZh7kV/3Ao1RxUFPGkTdkK4NaVIy3a46MEkXxI8GFM3gJdEYKzZ94o+lKy/v2WJOOZDROJJWwMQ+IgX6vGgqE0vmbGaTWcTUSHIjFYyxbODp19K1/IkRdfKKyaSq0lpdLPrJBG1NbTOCwB9NoE1AOgZl0oqySImjFV3aKHqs0sDuU+01F4jtm70re2UHnSk1BUPHIBE8gXXMcdqIm9FZF0dTYFTPJsqqHNCVc4H2p8tYZKugfK+31YPEQAVIsThkxWjQJ9H7nvtunwUowmdIRuzZKrBDSITxMQIhkj44t2XATZbCfEQ/nzsrLtIeATYCY05ZakeVjdNF4Oy1EvGso9wWrs1S5t+FnlYUM5VoOGu6WlbnhKwFBy3nT1DyRafl+aZqO9Mh6l5u4MLA85eULPS4kqHitNalWZJ09VryDQoGmg8Oqm+oExZ7EVdcEc80UyLzoeounXuOtB4xh6F/+TVJxIWtPXLRlWrycdfhxGa52oSqhAXBeuTaV5PPZXsdiLWtKpCGSeOxZjyoOa18gOPvUH6p0anNcxECofBrEQhUdyIr3XC51Ao2ZcoHB/1wtcg1JEmd5K2wLOFBRAUfFnlobNlKWiqa9P//OPPevI15ykoVKPlwAAEQcosJ/ck8lCnt+p0HLIsYouQCDqCZhwmT8AgN8yEuCtJL3sCRNgVl0DO1669xXvqjP1zEsVW0Vwl9Ges9WnMYbKJhJKIISbvJvMcu724hwcL7/NeK7A3koiIqVmhMjkP+yWGiAKx4MdfwxOXty7VaJgPOLoxLY7d1vYzrx615IyU6UFlenM7mcuhmlTdNk5np/5POoKb6M2+aT6Y/w5n2bXjcKmuS/7XTAKTmvtvfnatnbN+KQtevO4hSAjekuko6tgksvIWacy960skRqmNt3h4n6aj/FxbAsLKymyj7ZGTSRZ4Nrm7SWEjV8gOu3lmVXs6qHqQCBO+hycWTaaZA1q8ZLQnA37PxUJ3xBJMeFcHp8ECFFDERtDoskSYb0lwD/12XUsAFBpvo61ryp4NzLYCAm/ryB0apLh3bdydOQxVMjmyoev5EQwjZm7HZXPXCqcvtzCMJtWuvwryuyJ2qjvXCfv1svPq6BG1l7V2VmwlMXQpt2WdTM+tA9BqbjBi0WjUmG415uXSMBneb89EHR0ItTcj+Q6mCvW5bDvhUTee03IO9o+s2Y82mOHGMhkQsIiyjM8tDxMCtST2bSnR1Y6qaF2NJ5qHMDcGjYckzxBwf9MFBbBDpNT35i/0MAgu/8qz+hC3HAOqWdJ26gmOKMaoC9RoXBcT3pCW/5vRtthxEMba1GTKAZKiGzdJ8MyhvbQ4FEhjPacYhyvVo1h0kESJYovzz+QHV+lAowI8kLr9kZsCzRqz7TVLrdoXQmAjOQ1FyOXV67ktfNfGLy7NqJSm2ZSKaDCiOOh+kdjBidUgMYLMZgS8AOyh6yVJz55ovjDoJH5jn9ZHHcr8k6fnJA8nIgXsgBxLzHcsas="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001015 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
