# [BBH-2026-4-000782] S4 Info — Sealed (`BNT-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `blocknetprivacy/core` (`master`, commit `79b763a53c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000782` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `955b492a22b28817f8a08a5dfae4fee6bc27e8bd271b08779e2c3c2f225e7717` |
| **Plaintext Size** | `1424` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000782",
  "key_id": "BNT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5163eedd2b1b523873e53c674bef174519f67d9cfdbb039c1de29934d65bdac9",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1424,
  "plaintext_sha256": "955b492a22b28817f8a08a5dfae4fee6bc27e8bd271b08779e2c3c2f225e7717",
  "salt_hex": "225ccbcfbe9c1baa94e5caa49e5d63e0f48688a6915bc6acb272d6c8cb81692d",
  "nonce_hex": "1a9f2ac0d01cd70d728c24d7",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000782|2027-01-07T00:00:00Z|955b492a22b28817f8a08a5dfae4fee6bc27e8bd271b08779e2c3c2f225e7717",
  "ciphertext_b64": "LFQrvPdFU3mjuxOw1lTH6SXjsYPF449K8dGcE+ceuK0IJSQBis+9eJ12n4oU2GzxncEfyj+uMWNgi7aM9e2Cbjd4YFUUz/8CudQgf4AJbbL0dHLhNkhqNQGthTY3I8vRluxURNOY2bKa5dCTEz6nA+B7EkaAXMHe8wysRSMdOYn+q56dqSndH7No7OA5B8Pw5TwB0UsJnsTe7IEVHr+e9XQYnaJM/cbXRT2/OrJdZezWiMrhLcVg7GQShxJCzNnYD8KbtcQNzJZIOgmBnRKGor82XAykF5YfgazwIynfFHDWD0QcfHaJBByEGEn+C0GUqSVOVl9tJcl/EwP7ixZCxFixfR3ZbvvWZUE1gBYJcK9ZWaLRE4WJ6kDOQsrVxnK+IM1lPsbzdUw+2G/BlaX2NgsTmgO8e17CXH/PUk+aIIiiGs7euYARNkCqj5RPIduWd1/eyC5HAyKMR4bLsDozIJdb4r2xrcXGARBWTEuGhtGcmkVyBodptcx3giVIn8AUL0VnZPGLQ5w7RcWcALpErQRmm1+Hu60cwn0/xV1ixnG/IJhmwRu38yTTjxtKFKs9eIQVxF+q6fffM0BoSRFTDGrX6sA+zIdFbdeYMnk4fFa8FP7coxB07m2Vcg1aWtTug6btTaBtnorpry5VVl5iQNkwTF7/CW/xfT70WYaHloAYqyDKHGGKsXav4uZxCFI4W9C3iLkhX6L69BoOOoW+JmXtuIkk0i9OFAZMYTBmnD7m30d35ql+/HHCacf5z0oIp5d/YrrZy8INM1X9Ti5jAzY/ni/baxl1/wtHSVa4MTITxOEPrwgIxiJHtbwPAk+2y7LNZqNv0lzHJ4sgr+BdbmaidFZfDXNy1wPbqL2ps6tnju+jq1Rd9XTuqKkuVgB/xEp2AvYgCJIvaRaePzbIYIR2iXXl1cc1ADJsdOW3IyYFxI7nr7ljH/j5Brvw18UmyAtlMhhax3hW4Q/jmXwuv0r75G9aQvaEagIUAvoZex1qCbhzm7k7H5bzSsweMiyPY5UngnK66JRBWKxkh2X2bQatr9pxNBtbweKHsHuOwyITrhT6KlF/kAohX4gzavqxBLy3/6B7VhaoRm1sLNyTuOnwUDGKzuv7pl2hbYGAVmzc/pFbNCaUbFNq5MIG1nORGlAmxEeDwF/OuquaWr5jLpLT5iOoRYSUkGHK46PTecMgbo7KDKX1HH42J/EKNyuz5inLx+AE2l/09Tr2jzYY138EEpwPGFHdjYeYIH4ZxVp4lGcwAWr/N+fUPvcLoVksg4EeWBrk1OpSjJUPZQ1X/ohklXIMew2+1ahBMehaokB8yszzgLl/Ptz/mSZfNuvwTX2u7ke7gc/IVPXrRIUuVTKmVmHxpijaReVNQ1mJKzjI4wG2x3zkPxS7R6IpKXFlNSfvzI5bVVAbrFZ+lYC4rXteWgC7lTuhqHr00odsdNu2hbogOyMlrGPYPQOMOkmuI/gcrpeauiH8RfUDl99vSWcPOm1kNU8Spp9+gtXzb3TIVyghMMuC1TNCJyxAW0NcqYVDuwxpW2MmohY24bVLmEzcCKvYQmZaZTbleTCGrGfI99ByLSKLsiNfPXTL9HIsYrtUI1OuVVe1sX3aTawq/Fa+YWAhTDUxpnSobqtC/VWcY9odR5C7MVJ5jZLS2e+NW0RZpClzyfHCQ6exi0PsPE/bmpXjuKSj6+4btD0R6Y+/Wxh9iZwjRasLsWpf75kVWILj1ZwrcyvpoSbbxHLA1YstZFMcV8hGBJLCecOhGCP4HWtRwD6Rf8Vt1lDZKpFp96sPm6lDKVv12HozWFrIKvmgZ4DOTHcSGbhso6AaAeCs6PCIbN6Ezga8P+dKDebNht1BkzPTuM/ako1erpwXAlV1Kz5x/tf4rykStAT++z76kZLzx3XpyKZ7FWRfCOYb"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000782 --key-hex <256-hex-char-BNT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```
