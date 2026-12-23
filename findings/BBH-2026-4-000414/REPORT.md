# [BBH-2026-4-000414] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000414` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `571ce1eb8fad9012c5dcac348f3ac8025262e9b0958e029329b433feaa802a7f` |
| **Plaintext Size** | `1083` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000414",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1083,
  "plaintext_sha256": "571ce1eb8fad9012c5dcac348f3ac8025262e9b0958e029329b433feaa802a7f",
  "salt_hex": "77c40dbe5be8726467dabbcea7b83d25bdb76dcfc70b27064e3bb9c17bde51a3",
  "nonce_hex": "7c29510c2b0019b06b760333",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000414|2027-06-23T00:00:00Z|571ce1eb8fad9012c5dcac348f3ac8025262e9b0958e029329b433feaa802a7f",
  "ciphertext_b64": "Q/UwkNLHeHPD4R8HiA0s/pmCg1/tyQ20MbEq8k/erziHbf+7iRYAcTD39OyjTq7njjR49kqszGzzB/jiTHGLL0sxHQjeGiEElwduIHG5tbzunCrIOTrPbkIF6l87nsgd+utb5U58yUWK4rHx4SpVKGAViIALCYSmRjG1p0iBxGWn6R6PBCtu4Qgn+tifvtTc2MT6/0QhwsPf1WzqsFTYHLicECE0q7i79shqrbOIKMNz+Hry2FIEH5RHTIRomcT+vWQu5Xt4P9WHEosE+888e6mCmIFUEh2wJZ89qEjkc2pFuP4LLwnMa8+mEiZhfjPMsiueOR173K3Ln75m11L2LBF/s4BXc7AU6oTnEncd7gKRxUpxfQgUtv41uaCXTOXK/3od70/oI1lMGWAZxBJONBMMq3Wfmu2koaUfMAw0ZaoltjjbT2rUN7jonTxKyZ9dRo0S9qP/Kva+Mz5GY6RhKTNzYnz54cvNd++FdQ5aKtpaHK1ydEK1NMarJVLN8kHhvfUUd2TBqp+30Vbffz5hM1LIFTBtMeVvzz9GqedPkJyW4PHW5cwWpV0ANE9D/5nr/GfP89IJ0NgQyjuQX4HbjnF7Dd6d1SsETyVOo1UDsgElv/B9dEa2K8PUsawXTUlyFJoVeYp1V4m0BJ3XQdVakje/9PuNqrNzDu/+crO61Z5byiCy/38RKiK+YxVfjMQ76LjQd47RXK5T4jBEcjGtsK7/oowDvRhgA+KmCaAw9ed3o5SHySnXSdXRK60rltUjdNWHWJSdmQnGCDXO4HU9fmiAhsPDADfHdTBA3sdFoAUyclGpn66uZbGJOACt5FyZJRI0Dq2DNe65aidRZgAcTaI3SZiEavGrydtDozn+V2LUMz6NBW/1qXJK4wtbNRf1u/J1jpD8WrkI3dDbKLVQDcJmxMsYR9c1bWMBczrvoeMr9UVhTccjI5hVcI8pJlQbOzGPxF0s88ff6V7cntNQaQQrJSCGezVTJ7YrKJcJMnNnZrJXL4jf2JtgDwv2r9kx4wv4/RU+R0V7huc1Swmo8rzGtwW7oqqNwD9zV47SUoonQ3HMCxNGDKQx4QxtkspnfaghGMbs0p+wiYFdkYtVrBJ+f6ZkryuO5v0Fbx9PrDu4gmb22WY7whXymJ+uljH2KTDqIQL7frVzpunLOLEhC9vqr2k/OwQHkFNlIkgPPJK1Ziic6NC33XViJVPueoH7ZvOSbF7iF2zpAxf6aRF5Ki3b721hGBgB6QBpkrrvB9ZXIS+ypAiSdxaSKs/ma6WLKK7JIuSqB2hA4k5+q13Vig42yI99pTfjHusrVcsBeSGSI51rU3/cC7Bhk5fg7rkp1yVe3EEznC2AEXu0KeA11eKqURtUcBFkMPssgp8+PA1nHntXVxHdS6Y+S03sOVgmWUN5x20w7wnEx8KpkYUTK8iHqZCwog6h1ijGqILXpcSa3BnT55CktmsyDA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000414 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
