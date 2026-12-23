# [BBH-2026-3-000777] S3 Low — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000777` |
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
| **Plaintext Commitment (`SHA-256`)** | `51d6213dbd4c722a21c68a35b511c1f923ddb1d003d580534e65298fe04b3462` |
| **Plaintext Size** | `1405` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000777",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1405,
  "plaintext_sha256": "51d6213dbd4c722a21c68a35b511c1f923ddb1d003d580534e65298fe04b3462",
  "salt_hex": "78e0ced74170194d31addde9be93182b923d7072e35e92c4d1b07a055186050a",
  "nonce_hex": "1d59466c6c7e0ac0bb12e7c7",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000777|2027-01-07T00:00:00Z|51d6213dbd4c722a21c68a35b511c1f923ddb1d003d580534e65298fe04b3462",
  "ciphertext_b64": "Wtokjj7OnW752CU6DwvJA+Cbm4OfmwTdSAbOWH0eo7ApApKllgokpqBuy0EF/ZYD42xLbCdN9B3ZnGrsKAZqlP6LO0hiBpUIBCBqvRK9bThTLW4FPUmp1eTdgAafYg9aSTqbYFVjgFacz6m8KTQywQWWB/Lm2JExLODsPJjHq82gz8fc9xhU+FEIEmUkRYkmj8h1C84hswh9VCrJmH45ITASiYnr7Ef/2pfhtBLDHZsEt17pS73ruAs4ymlFRpVaWQThF3VbhVPwafF2HGe5fsy0wzLsdZtfx5XYLfTzJfh2bdAsd9jFFzUiuMZzPFyBcC8CdW5ikgRsKfBtvZ8/AOrxoht0MvD+zgcuUdwPZ04UOpkUt08200XqAtPsJsde93lgF+vP0oS2oIIaFQ3sOHe0NZ3pZCkJgLeO/a7+VPwMzVy0Rt8LB6O/YlhW6i7tiaSHSPCEcOfezDsrycg/BYp0eaFHFuT+vZUzdnqFpPgF7b6LPmxM+4ktyhnaQ0GUCxaslr/AwvPQ29gXPrVjM/4Bi799IaRzgwah/RMQIbdKUgQfhhNcxA29cSOrjlH91yUAFRcgROCFc3nmBQs6GalWqKGEa8rcQRtUAZdiNK3ZBCn2tOeVybOhqnY5M3FNa78b2nrOPKKSMTMO/1m//BME7dEeQWadYGpbGbCM/hbohwhBXI3ME+/DNSJR9Lx+zRKFkdtFoeGSHRHeRPs29NR77k+1l8OcRTcI3y1nrWAH5qTllhvt09AV1s5v1CQwmVR6AfDLcfz1bkn2tI5ex+nwbAgj9Z0BY2J67GwbgoUtPqXbFMono0cM89QhGg5WjHh0JhxYkJyjuPiJe+UrhiQ7nh7nxVpBnupfK3LhHoE7WLE0dOtSpUnE2+wuhiBTgQylxevTXYpoQK8+kv2mJN5dirP5WB9QOQxSkkQy/4qIYXgEB/+st3Fubljp8+uUDnEo/4Sha0C9Q2Sa2iAAiNhOYRn98x8F8EifzX74YiXNIwlkvafhBUiR5GpvLeuk8yQUqfkT+bgNC+3RUH/Dr+0f5rGG49848mwD/QkVrpHgGvh3W5EladjAuLy2Q61mQw8AvQr/ot5FWNkTZ2MB3tAaLD3UmoaMUEgs+l6LHfbpmXxxgGPbnJ684psH1g4H0UyZmAq5hUV4ecaI1pOk4CMjC+OnTErV85RoaJnt18Cc5ook5gAo/zxsl9LrxcDlCYN6kppocBvS4seDsc+dGTgwqJ6rHPCZGaLJcTZLGrvtdxp+6j3Vpc4CX0VTgBfEZkXQ2j3ds3nF0CXWGGKG2JZQA3e14cIiIiAejYK8YS96uY/dJX1/KrpxWK+1RudGudZvmwblMbQO/MEUI5WrtsAOXbmLivA9XYbD+5I7NTVWyB8uT5v9Mq2ER37KZOtZaCWmgiKfkqnkQsJRLKgDpZEMAIAbuqv1sfpFS1TiJAX2CAGBaaCz5SeuORzuhjk2B6tc+7liNsiXxQRI0VoS/eAVQMNLknJPbpema+vA2CviDMD/cFmeX8DIuAy/iYQv7VVQZ3dRnuIUam/2Jm276+ZVTJqbTDGZ21LWxYMEeZx1aeJKzlly2cRtNmeDt9f8CYAdLAJ0VSO2OIYhJFKur+xUPpYzy0sEXuziyA+AbGfwkfBy7N6nDbynmTRDvl9y4S9nC6x+rRezoTHBkUosgDJYgViRpDl8/NI0O6+r3y29t1X+w2y1jaANfqNyycIH9yu9AAtO9hUbzlU67E1aoKMq14HnUXjMWbEhiQ6ut+AX4epUE934nsbZil/LicmCO6vnIDDQLU70aWkyGID9lrcGHSilNM03hY1BM+oOiXmBbPPrZWY95Kn+EQ8r9UUC0qrsUXfnXsaaywxahIirPd/mNFtgPxO7al5jjIg="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000777 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
