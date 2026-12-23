# [BBH-2026-2-000366] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000366` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5f25bf397b1a87f894d7ca26d09672e3dcae2abae05047b17b77741f4df7a455` |
| **Plaintext Size** | `1355` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000366",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1355,
  "plaintext_sha256": "5f25bf397b1a87f894d7ca26d09672e3dcae2abae05047b17b77741f4df7a455",
  "salt_hex": "9ad1d92c2d1b65eecfb16a4b3bad0180766c33d253e08a2d250c6f4b93d4fc91",
  "nonce_hex": "7062c51b60215832355bf1a1",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000366|2027-06-23T00:00:00Z|5f25bf397b1a87f894d7ca26d09672e3dcae2abae05047b17b77741f4df7a455",
  "ciphertext_b64": "DAfJmkBKteWHwpUZZeczuuEsMPuABUCiQLvgNlr4OWuZYtp0AYYQI+y/ifb3cIZDCeUfYgITnZvLruRPUgSudADHf5+QN2kKhDA+i+vHFjOQwa8xNiu71QZmiPkCIqcQ6MmxV4bnAB85WPw143CxGxvjM96kCsBbvEFNLlcQppr3hMxNtuggtUXF4FHU4FUlrZFofFowdZ9VU8x2Pgmum7oTr6KJPdSwBhm3eEqUZYYbfzhfz+55XH7LSgOULQ8Zd5JyYaIjsCd07X9Yoy6NqR9s7aBNB99N0Kudy80cGuWRPOQWPedC4/ETrBrYEggL8Rw0gtql2IJ8G+kd/HyChYnsQMszuKTentnROKCju4jvx3XyTImrKwiMde65Ai78ZFCGQ3Os4R+NyW+UgGibN4YfnVmcYzyA4a/ahj+5mPDI0jZqcU5mvVNFUA/9fg+xpQBLlxeC0ozamjNwmdk2FyhzBIcLuImwbWuPRciDIpBTPCdyMU79VBokkI0uQX5mWqnsqK1pf0zALlW1WWC01+J+xAuUfRKt8YMk3y0JADbZcVH3l+LM+7PyeNyw2p2uZ4TDWcM04bHpLLjVii14lG3/M9xaGNKNkdhCA9YH36XDz1I5EJXjVSxYTy4NpZ0QLq/sraTOan5WiWSdTfIywwWhWttKTPYApi2aHuprXZ78GaHWSKsoL+fL8VCIUDYvpeflIJgdjoN7yXLrcR1EOu/bdptQjM88TfTv6OIl+MJgrYKUI4QlIER5iwDGTgr+20OEQi4o57HQ+SSeO/U2PFV0OxH5Rf1FfHCi42T3rO3r+Dxr3U0tNsbrImqwqEFmAmGbk4tLgOgx33Dq2vr1y9XKwt5dFXmVj2Z9d1lr93Gk0E/vL0Ifr3SXao6AJ63dNorkzEHDJeUaOdt9lQEeYSLYTtCrTr+9jvWHswk2lmCRQG4QwS1Nt+k+IERKiMq3wpH/XuvkfhOa5Z0vcLed184uige4yuHNqRxdgvnr8Ujd1swvexZuuFqFP5S2LKkdtP10FwzLPhPMJGjcsdEPPhCBYwE1z4+A3Uu5Hn4gFWuG6Y6px/3O50jD3UBSVtVPxcAWCOrQRx/O4hkePBjnSvaZ43wgcDSP1zvWHnEwZ8ClYJRU3IAHdi2rDIfU5MfwSe+GNsO7jOiqHbsoJv3orLDnjvSMcnNPuSc/rhjyFWpElAUDebOa6d9LX9oiIdLIZt33LlusdNijq9mpnCewVcdZec2a6Qla8dOPRXOBlv31RUdZ5Uv5xmHtYJB/ijT1xkloJ7UpmUksh2SlNUjNxUl2BZ/mESMlqZRMJK/VuaKnEHv+Q+eCuqTRBlaujG+uIOnHeTMxapI2WXwfhGNkMzwStUQ3WnUHLVPwri+sB0p5CkNZY6n7M2E+e7CfG3GEde+Y9qlnMo97ytu096aQq/R2OXyT1QhO0lfXeUHw9K5O/3gVfUHDUFpH9iN2uG/yfwEovHwg1ErEAGd+R6ofMO6PuEQc72fjtx1sbSu80xVq+zWyWzXQGm0HlhWrzyWc3xalDqxGRrGfKadxZw7MyAnQfGho42j1tmawQzgKaB4lBygsGdEx+NTAeq11VCTEKEJ58YUgXTPcHXNIB9L11/okSsFZM4Mgm/FBBZOJWJwhIv9XQegjA/sSS9EnzuTBb/r7UofRJBi2RCWJFZDKSTNjkj31kIxhJuT1nedrATS4vRGE0/EJONAqwpCMyNqXK4uNqpuF7ThI+EjeCxB+49T7Bqxgba4RGJXh5tqOOPofnxXLLdGG8euSg1PlAr/Gxdn6lOj3shtbTOyjjr+5XwyaMyGmfroW9AUy"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000366 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```
