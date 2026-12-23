# [BBH-2026-4-000413] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000413` |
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
| **Plaintext Commitment (`SHA-256`)** | `c32473c852702d9778139f196dd41cea5c60635eef8be6a06191196233439e1b` |
| **Plaintext Size** | `1111` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000413",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1111,
  "plaintext_sha256": "c32473c852702d9778139f196dd41cea5c60635eef8be6a06191196233439e1b",
  "salt_hex": "5c72b2c105697e9634f00a5bf83e9c99799d46ddf14cd90c8b6c554820d909b9",
  "nonce_hex": "a66a176bbf3bdef5ddde88ec",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000413|2027-06-23T00:00:00Z|c32473c852702d9778139f196dd41cea5c60635eef8be6a06191196233439e1b",
  "ciphertext_b64": "n+KnBlUhLWMUV5vizicHbweWlxT+btOO7VAPsiFJFL76ebR9MPGK14cY3kzl2HHIJv3RsrMWyALQhtZrEUhYZKvnb2+281w/6Tpm7rlE/CBm6tDVNMjlw97rcXaZ+Q2hhtrTDXUf+O77rOkR3qm58ryGTvLUkx/B0m4MZdY6aju9aBJkppmarQQYjoRBJl7XEtiVO0kXJgOcrMtHSjyfpt4hDY5iER4WGZ5NJQ/VNAVOuNokwYPP1ud7Eh/cLeBn2aNiG3KUwAbvJrmAgCgl5ZSZi4fo7xm1zdlhgXoiL5F84nyWV/62NPIpXZsrwIC/c9a1j/C7t5fGiWTgRE+TEAaUYqQi0/17quzAgp50oc2ZZdOjDPnarroQ6ARzGoYV297vkx05lPRL/w/BqbkuxVMaJFNYNekIAk306KiPjATWeTAsyB89irJwa3jv1XsbF3imc5tSHZ9Qjvv8sAOSVzdmD4OmEhY/baru82wQplB22UR+sOJgkIS6+kgfjteSeQK6dyAmrEdOBTKhB+9Y5iGoLbKBRVBKrmb80BhbR4jB+BOoVr19tlsAuHu2PjHt/xW/URxulBQKmnREkqeWxr2fWuiuJ9+mYa2TamvXXArLiLRbKv4WlAgMJJq+wFhX6GbdS0xhtTEYx8w/FqYyfP1eW6P2u2A5b3cvz3JOtimnrfS95aPs8Vp9zDCbSM/lsqnqBQSyhCyzYAGjpzBEtIEzY8R42rOCf5M+SMItHGobxQd63bNY/IbJE+2x7EEJrj20hlR77g6f+4uyNvEv3ZP4fzGC3+K5kj5xngQqb//kXZk8mWZz6Z5ptXI3zjwNkmy1Y2sp7TTCv+fV4iwtXcHpM/ZST6Wpo094ISPTny3CyEZ8uDuGOjBJyxQkQsZoI9uAJkRDojs/APWpPIMooUFJbqHx9aYVNSLKpOKzQy3aqFiZSg9n/ga5crwtO0US6BJURg5KO1dgTvuzICqUZ3bMAm8P3qhpD/BUrmX0QAg8ThGzcw2Cq9fT9FFSbe+VAm3FjUI8jV2uBwV81d9TEnT8cT0DLvo6LdKSvkmD9wtz1po3gsD3Qq9eRGilqzVtUP/VwRzlioCWowEdozgRmvX6WOugwBfmmnA3khuZUQ/5blLhlVs12NHAkbca9oSnFk13CZMiRZPANFN5GxMPVbxbVGWVOGEztt1yg1g9MfROiVVeg8IXkgT16wHv1H+JpBNWrBh5EpDeLk+rHPcVLv4tjuogLSPk22R3IAPerl3vTR5nBqOidgUZ1sR9FCDxBToMpKeh5cANzCyG/XWzaKTNNScsKw4JCaQpiYzY3zU4VXdFYFFKMf6RwpsZchHSKzqBWO1BM90bdS8cBv3ViDJRdPyEp38JkvY1JSTU1AkTgMUuUZ1S8fNbC1HbahfesCvKpVjic2UD8D7VdbeMXvIx8V3OY0EokgaPa6KrS2SPBumQjoq4n2fVekmoFNRdDOn64LW1Wm2utPyU5Zl5hTlhSIPyyu8="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000413 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
