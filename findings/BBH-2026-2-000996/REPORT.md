# [BBH-2026-2-000996] S2 Medium — Sealed (`NEXA-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nexa/nexa` (`dev (tailstorm-k40)`, commit `da0262d429`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000996` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `a116fab36cff76915d4d1c5213c6427ba2509a0742746c2080db03dc68cf0126` |
| **Plaintext Size** | `1238` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000996",
  "key_id": "NEXA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1238,
  "plaintext_sha256": "a116fab36cff76915d4d1c5213c6427ba2509a0742746c2080db03dc68cf0126",
  "salt_hex": "52eebc5c931e03bf186d8e1b5aed70707347ad5b2dc48409bd1a8a933c997022",
  "nonce_hex": "f8cfa8b70a2b4d01c5d23e93",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000996|2027-01-24T00:00:00Z|a116fab36cff76915d4d1c5213c6427ba2509a0742746c2080db03dc68cf0126",
  "ciphertext_b64": "qxZcGAXvHc86EVSnOudFrz1VMIR/YnkSSjowxGqc5FqirxjsXDgshFbmU9REua7IvHSQHa1P1tWEZUYAFgENdhok7V2Y19GkwW3yUpgsONN9RVSPpSXORYRZBpErf0G36FWZswKiZRJ0i9iqTZAYQnMANDpI3JoKNz/lcN/PmHTybQv5FkQAk0zBxucrIrKV90NIsHapTnCAa427Utdo5xIFsMdNI1r/trXkfqow1047pDCsta6UFD/W6Xaz33hIXQ4aoN2gRvfgtwDBs3fhxUenL+9OgrzfLKavUtJexYu8pf6wJnPQpkPmas81PCoq981d+2pk5/sTInuCYtPPTWu05lKDbaJNuHbd3WNN4XI8V+x8v5XfKr7LpabmMTuEyvpDF/ipjyLWFKqQAGMl5Npav3gr+NSfgO1g6NLLB5TeZ0inGktTW7D19xTEBsx1oJ2OqZDN52FNJ0fxecGNdXnc58XQ7Ois/BTZDhvJqvOcu8KdAUwKbgPgz37Tsg1oVw1m9iYv3+h+zPVf7qsScvPGiqWTjAM/ipVfvJuouCs5MskhOU/OHDyVQHggwRSBDnnr9obUC3X/uESA5r+T0+6bv2pErRy5h+9qTXiuNsuckb2BMDj0Go33vOqDTv3ctfTA61oj/u/sRdoAUUCQiUBIOOwM3x23HuDdUTd2OfZhD3B1O3PC21k/KnjfXZIH5o6v+EspQXGHR6mQVgyToGRk7PhTsfIIWI5WSupUBj1XtGr+o62xBsCy8I3Yf5i5/gyIvEwdajOt9qyEx9v4OBNTVdUa+IJb9s4ucN6788qok5gS3EXiReR6yJNgJa1QFFhWMz8xe9Jw56Uiqj5qhHncXy2KB3NL11oKi8dPrlbyLOxgfMH1e+UbydZNXUzrh1mmGHfqYjU9ORp/TQSB1Jyv9qiZCdc4GTQd2+dphAXr7p4pxz/Iur5977UHNRWqTDldaObU1g8/ub1W4VQgpESKYlwSMPxOa5C3YH5CeLf134gnaW6fNcPhhve78bI2rpbHRI1tETwfUkXO7/uZoiwCptBuQo4GM9UuvoFpF3PEVjb1Yc6aQBUIv70nlmt+ogwyW4Szxkwh3ncXuNIBFCUIeWWstKdEse7xl9YA6mX0HZaHucv2GubdZIwRGZ6uQUPHdcr//C2q6RF2uwZYdnphqrcajIyTD9bYV4Yh77i+Lqp66G7U906PxRshfDDkieZXjrhNafDkZYNdDJTS7U8V5LwKL0jjwzjEt6PTCII2qz6y9uGMny7c+ybY5s0hkgsb9ebpvPuKw7cSo2AMJqmrL8aCynBVAKe0HaK6bFwPyvxpbAuWbgHYUY//2BzFgByIp4YIiCmvMvA5fT6qANp0pZ33C6U7/ykLUMqnbD0uYrF0yWX1Vvnoxi7XlEL67XK4NZ1MRYb/dh32kG6rWek7U4pQsXs+ElEJLl4JfXPr1wFWwYIc4rHPBoNIL6deH+cMrduQRC7pRZtzwGLinvDyX+5+0Vm2K7v0RKa72J0ItkzffRc+/gDkwUgyraugoLW3+Ma+Qt+5GTRUpXM3kdX3K5va6Y9LPn/UyF+PPInJUlV6U87D8FyJ/3LRJaU5KDzKIbd1gcDzor84D6w33y4wECXUq5ICZBExsoXW4x6TixrCr5PWn8Y2QVhCUGYEXYr443pk"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000996 --key-hex <256-hex-char-NEXA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```
