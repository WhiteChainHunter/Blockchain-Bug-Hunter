# [BBH-2026-0-000979] S0 Critical — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000979` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md channel (pending send) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEXA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `57f3e7bc0285dfb5ef75c021f1ab5d80ebeb28c1386102b938999d67f28c7956` |
| **Plaintext Size** | `1578` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000979",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1578,
  "plaintext_sha256": "57f3e7bc0285dfb5ef75c021f1ab5d80ebeb28c1386102b938999d67f28c7956",
  "salt_hex": "f81297b99c51b2cc93e408a5e44ea53c63dcdcd56f7d4a7bd6b46eca0cc355fd",
  "nonce_hex": "4ce8ad7d250dc5f5c5646864",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000979|2027-01-24T00:00:00Z|57f3e7bc0285dfb5ef75c021f1ab5d80ebeb28c1386102b938999d67f28c7956",
  "ciphertext_b64": "/hxd1nGsEWxpIDYNMfQPpyr+Cckuwl/3QAsNccOQX/2DP1w58UrA1QHiIt8XkVpgHs1wh8Yuzqx5bSKwcqk7dhQZpxs80iGoIqBcH819zA3ETarX02ixsrJACgg0tCaXsy57M6fCAbS1co9kJsEmV5DDgffsvTnbFWHlTZ3WoEFod/KvWr5bY5sVXqOMiRpXbmGtySs81ZD207LFn0kE7DdMLVIsPAkJfWJ22cy/gAAnS/010Ocx0zcvQG3E6ZKy6Su7v5RVkIhU2rpxEW6sZqxcn1JghLGZyGxsZp5lOaF9iCkj4ST5slygDwYQxuP3I1gfOwseB2X2Akz5ULO27ccD4rdbUK7S89txm79eejnQ4kOLlkZbp+e0LpRQQR90Ent3yVEmfbuo/zmBjYr1kUrLRdFr1KYLtSav0qTCUsbQLQaOM/3++abPfCiduI/cKjVdmhp9byNviG6/xJmb4euEVFFRO5pNYRBSX/uz88b3OX4xLOViW+x4BME38d8MKuRycBsIi6UObZ1dlj+WbaRRYMHe8RHcuxH5Cvo6rv4ffXpWAHZFTgicd6C65c3o88WOr6NF4KxmzppsM8DDcIAmqz5EaRyUS0unCGTxDC/P6gYeDwa+2jaTDG+HE0bdIItue3WYj0IxXl2gdnEvT1xlyWodkwNcVFbAR6R8RPyT04qGQVQ4iXieuwofyCnnkPlI+w7lHj9e5bolreKDjMthIQZJFO6CLqdrixkGiiSbsXwAJDXNx3rfttsrnT11FUfmWBlfTPWIwjvFXdJ5xNJs8MuLld+t5YP25/qfaHqJHF3rDavMnnNsvY417IalZ1vS6HRg3U1aWQPK51QfBySIOnxcF9ShexlFMAgX5SE1icY0A8k9Fh8P6S5vyrNDKV5xCQ9vA6mYvcEOY8xStDLL+/b5RqJyrL7wEoPfwrx3O/nxcrELaWiTEFNkQNYBRtCMDAxzmkGdf/Ji5GOR7Fztham5mjJVEbhmZVTpVqlwpJb5KQrAXtIyvaUXpgHLdiQdl9QVLR8SsDpp+82flrRTpY04AO1zVWHmGkSbiwdVxzop8a35FKixZqw3rU/LGVZeKgJkxBLfcVfzuNTY660ETREPn5ylxzGUWAwomeRK3eqkQYygCUmW69xdN4YGvuHHNyo5DpiiEF83z4M83bWCRmCRK2SUpPkokmRsHymIsnVuqO//DQ9mtgaX8h0iF2Q2XwTf+ghImUADpro61G/8iOu4DexuYOL3o9rlH75Qhr1bWTzcKrk9YbvqakVbhYdkN4mHX2drLDbg59NGmU/TrdH9XV9q1UCIP/s9eE5X/kx807yVwujLsBCTYHftPNw57fWwlDGygzYNqwHpGm9W4GJT7/brhmylbE4KUzgmJB46PxRkLsUsQIfwwPVqNIKWgMoCqJRfduM6iFJ80+c9kRTMRMqAFeqDFLM0WcYGz0ivb/CbuKBogEcbOdzVsqWrh8wyrJ/FYwkEtASlq/RxqjKR+ewtc+1Cf0FavTaqgtgpYI8+tyUKGlG+/wdew7ANS3c29pLkvQlOm1vbfMn5CtTMuPN/68wrnRjDFO6n/2RSSpssSEXu469NFeilR+P7sTlmAGkcev1qp2/bx0ZKTBgWd9+EckTMsDk9SqzG7bqW9Ml1RPzkuiJvUIXqVUA1dA9IMGm2WsxNGwaNqZ2QsP/E/7R+TLgVQhioPL8WMx05x7JJD8R/sLAyV1g9b3y3zWFn+gzq45kj0F0OkI2XG4PkkvspC38Kdi6FBElJH+KrR45CMKMVJETP33eBM42Ghv2zgyc3u4GCN7Lm/pKc67JX9BWbbPfbgK7FU7Vtmbsz623UcoS6gc8f6VIWN0GjjA31ArzbH8sXTz4HLU7pKqlsJG6Tx/aH5LnWTCL6umxf4WzfFxMaZGH/zLDijG2LXCRLqYIw9GpPhcX503XimBJf63L7hfXegQeddf08XWjiXyl9PJVMNuh10Ue9143Jkd8ICA6Sit86nZszVaWdXQ+OAh1GNScrL7HTHZY4wH2CArEMXJmBjdYaq8h3E8uRT5q2gQk/lFLx3P277xkbhOaLhXV1YpwKZAkg+upCM1nix01m50ZSDYpVz8om8rM75yeEROGPZg=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000979 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
