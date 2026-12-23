# [BBH-2026-3-000778] S3 Low — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000778` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `52696fd3f359f03fddc32b4bf66a456864019023e32f599146b9c2f91a39cb92` |
| **Plaintext Size** | `1197` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000778",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1197,
  "plaintext_sha256": "52696fd3f359f03fddc32b4bf66a456864019023e32f599146b9c2f91a39cb92",
  "salt_hex": "b954905f499ebfe940806edaf5638bf7bbb801c12fb8e1bdfe7878c3ca578ffe",
  "nonce_hex": "e28d494a66eece4946a6baea",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000778|2027-01-07T00:00:00Z|52696fd3f359f03fddc32b4bf66a456864019023e32f599146b9c2f91a39cb92",
  "ciphertext_b64": "io5kjyXyTkVBGbk6GUKhQaSzIIpoThdWo6EHFWsONKmnq7QSLLMdCY1UQQRy/xEj4T2/3ek9HfgUL3Ky8/2xBjp1JcLtVfDjcW5OofXvrMBgyWv7BrrPUHJz/XsDktr2iGBfBC/Y+xLwtiWIgnXa+Jd27EWSDImtkLolnAN4Gi6LCLcyGFKKjHZyISy7SY8HmpQ8XS9kITmPVI+/Q1aCBi2TrC/1RjVDIeaVQiV/FGnRW0xkyP+NwAwunDIDgoiQB3kCOi9ZFVxVBXmdQ6/1zTc5wHo7dglOwcpCYDo8qkERtCEl0NL5sLuGM1Nxh+PgfK/9lVWwBePVUkweHJydR2Jh5xr4uyHl8sd7/XbP8GNs4gLOz2ISOsqTPERduA2rw/GaSpjpGWa2/0snXTTiwoGOibBk0RivdIsc5rhXEF/jC7d41k1aqCrJsyiSRGTylAHZ4A479NVBWWGbQ3eTpb68vueUq+O1ud8CTPY+r/nUrttCXZhHJLF5mTelj7wfHJTwxC0X4vW5SbGkOdYv2dosEjgrATQoguhZd0/RtfDJq2mmwPqs2p/hbIUUVAkd4eyqotSB4gNxBTMB4DVsG3S38wUBzSW9tN4FkM1IMATeGrFIURImYOMONR0FB9JFs396z+E5OOtLZVG1BGXhDHlghzdNp0PTtibGVpufanbxkPXHI4ZLlyiQsBzDt1FKdxsaMODBfCSHwuXrK/C534hEw2kSZOIG5TT6yKG4ujlrV/fK6wdbE2dCGGo7VwKJMRLcZsMOK5O+ULiHf9FgbjJpcyXH6dqg08akCi7NGl0RfuinmqiG9P2ndPwZ+1zJZgkC5jQ14Mk0toRYngo1HitXWMqyn+y4FAIzvqK1eQTZZ1/kXwIDuzP01Pr8XmJ38rZi2KXPlck5ohvlgj/nP0mVHmSf3hzoSXJj9fizUos6Dkb2mJAzVU9YtAqwLCjN4Q6CEa7YtHYZXHSEZF5gclY3CCGZovtWnmyj5+wKheQj1cUaKTkKoPH0Sg+fhvWeqg581NLC70ZUFgPL6mH3w8vHfIkoo1gljB6471Rr1rHcIFOz+v9LCfpwczVnCyPi8ZT5TeR8/W9xuCfV4W6mz0WfW+k7j/nNSjof9dYH/ocpe2cxzdbj1WK3PQd70nPDTtl48hMdRqscrNVDKF1XU8ous8+NN0qQhJCjNk7eC4b+xnMy8pG/YY5czEAlGLYTzF914kZeto4gQflj5zrAOfUXFPNI99DNSqj6aKVxbXUTKIu7kVSpqA4frpBR85BE33z6vC2Rqs9nuSgrmf+fsjnsehg/YDpmHc6XAaf9oRoVllr6OU5qvsEcF0ALbSoy2EXkhTKNP4FfctMl6K8E2qcoXjYZVt9OIV3v+nuKtkKkOfVJUmPp8p7BRsXKaGLJZYPqX6IfWPeYnnC1+FYtNK4ca9VSVD0Bx/UmY/cJ/J50jWqKQKuiChUdbNHcD8KQYXRLBONm44Zl61nFyXDYSMRDdumiH6yd2UrawoelTgS4B4a20s1GZLMYbvE9el8a+IngTWPEy7yjM0yfWBHq30/WC06Yuj2yydaGsg/WrihRt6McHaP0qMoV6lErm2W1B0u0az7A4heB/pBouQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000778 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
