# [BBH-2026-2-000768] S2 Medium — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000768` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BNT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `7fc048718dece391bcb62d0d3d69c5a9f8353ddeefb836e5d4daa24761f06e6d` |
| **Plaintext Size** | `1455` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000768",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1455,
  "plaintext_sha256": "7fc048718dece391bcb62d0d3d69c5a9f8353ddeefb836e5d4daa24761f06e6d",
  "salt_hex": "a34b5737fe841a2410bb955234c9c2854b088ab82e7ca6d70c8e4fd3888be2ad",
  "nonce_hex": "728aeceb4f3f9d086484921c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000768|2027-01-07T00:00:00Z|7fc048718dece391bcb62d0d3d69c5a9f8353ddeefb836e5d4daa24761f06e6d",
  "ciphertext_b64": "PPmraq/tLNXvvCDz4b3PsW8aYfrDNCZA2TAsRmbabgym1xRD/fXF46fDP9bhg3gu+8w0LrCVb8PtHR+kyKV/7s62F1jF/dMaTcYtua9yImcPRgOnFYD5ouC0S5FkBaahPO9I9QzoUSxDfS2eWqYuwhcTmCAvIBE0Dnc3+EDPeLQ5dHeoiBs19f1ifsdn4HN397CJAxuHIJoQ4Rwci2WCqKakkzxhLEMQ5W04PMDCzmDaNPDQbssHhWJ4ykU7EVjrGMdACbw6SRRgtZ7w2wVVqAbYk0eoqtiMCg2+geLt5Bw5G0TdzLdt7q9xdSELk9g6pcLqBE8goHhS1/EfN1kEQAIfCEk9oOn6oodRvDgI5TU4lQh+UqgemaN05iS2Wyy99HbdbMBgC0zM19Z/RzG6Nu7zm6ZIUxU9J+6OAQP8MY3x+X/KrdWN1VyQGSOx6u8Az6lG3+B1mdSScppx5WY3+F//Ga8PfZnI80ApKQ9nI0KlvdCQHFcLx2l6znh9VC5YEvOuHIPlAL/ucuE2tcxlQ6QAbm4YuYGpPX2G/KoTqICeqCRzFGiagbjIAn9zHRRJ3xq/cPbMMax4Ti/JFGpvtyv3bKfjmRsfraY9ih7gyeDapRzFcpyrqUbo6kIDACUJFwLsdwSvaeWS8zlSh8/OruifqriQZ+7ciiTg0F2vCpy/3O/HrWf6nN5g6mSB5oqzj89J2MjY6OcjH5Azp0KFo9dr7BjQxr+ZDv7irExqEiKWlvTryCcL5mjngq7Cr7dYYYDKyQlDs5JYxQx6DkvECkRD/hr16SIJTlfbkhc3GfYGvjL7MOlpLXmTNgODbAheW5tA/Hm6rTz/PX8zzPDEgbSqArlX52AZwckqQ7D0142bvgsK15ivNFN9Jmh7PcJzd+/IWJUFAqR4c+TR9EI0DxKrsVkLr6pdPKPhaiwrC2qtcz5XM8iMhGnpxKEaJhVJGcMdV767TLHg8p7BBabr/iVx2YtMNOys3q3Y8OjPWdB/b8vGrsUUk7jESndDOybLNqTwPpDE4lxsjthe4B2Nng6lr1e5cpiyMWsereMOTrmf2RkwyCUR1pxHtIl6ImjZXgcO0cFjEC71naKikyoctJBu9cp7LF+xgNM6GOFCVuWhnJn3pwYVyhSxrNWtDf/AtzMq4xIFVloXfFy9vZDj+wa65AkVwmNFo0R4iI5bh9wWp0SyuGpsKCYGX3vwVjsCjgHnq95ZcHkJQ4cGmTdoOcDHzw7zANdtzt4VTg+F1a6MXWaebqhS8fxh1iqTBDd0e8pes2CPzC7q0i3BBmHog96sqPdMDcYkM29LkLWE9Brp98IdZHO72UmeTRJ0p8ifs6uzyzTtW8GIH2Mqn9sYMoYm0aTPnV0CqTX1RAgNA9FNCh3p30EbgqGswOjOImvubSoxFwSxADzYkFzR8+AjNBgN7KLxK9vNSnFPwmJWn99Bvd3J9XlkqE3PnmsyBBCpdcdsS3Vp3K1TwNUGS0EyAtHjwTSYXkNv7gTog+Pk1PtEWueI8l6s8jbvyhLFzMV+XQSbsv6d/26ZP0hKKBAY0GLy+Qn9JNlGC6uZ0H0IK69t4GjUNH1Y2hpWssjXlgCpUIgsdclDbjr9tZTs8ekpkap2CFKTT2IEZ7/TtOc1HG4sxD3x19aB+VGN9wldECZXutFPsmmGjuWVqfix1+roW2/cJMhmWWl6k7HbR2GJWDTRmpz9CI75M7vF/kUAhZQVbnL9dZYCnlMpINcqX69lda8cw19S777spyj+LdzBzzdd9WrsHcs85q/oOw7FNVmPEF/DR4WS3fq9XBvNPcquWtqt9yjJ2/1uogPjsA3Hbx5BEOaLHz/NeEVqkvWqeMErlN/rk7jmaCeCrYuNjTcxZVQad/b+kwNxAPYPV28k3XsL3fhpkLRBrNhbXcqwiZD4hl7cOelFxpoIugeWu14+53ssaXyBpdPYMp8wimMrCQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000768 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
