# [BBH-2026-3-001022] S3 Low — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001022` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `931bef1aaee4140b5e6859725555189ed7f6c87aa3bee364b9561172b7ae736e` |
| **Plaintext Size** | `1363` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001022",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1363,
  "plaintext_sha256": "931bef1aaee4140b5e6859725555189ed7f6c87aa3bee364b9561172b7ae736e",
  "salt_hex": "54da9837a31986e4f171fc67ca5e51cebbe8bdc95ce83298a01fa51ae8d0aca8",
  "nonce_hex": "2f1de6ebf77ddf450ab09511",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001022|2027-01-24T00:00:00Z|931bef1aaee4140b5e6859725555189ed7f6c87aa3bee364b9561172b7ae736e",
  "ciphertext_b64": "CwYx2oQ+5gtA3NDd7Q4GZwJei1I+bXpJB9c0iDcKA8f8Vo/Wwi0xU2ap9Mgdq564NzFmsj2Wq4VCzK1c0mNoB2fcp4HRYmeVizjlc0TaM8xUtdqgKpwT9m+/VpkcNI+i12ej4f+iXhfau8FQzOX28LxeuylVLbJ7sxWNgoVUXjB5Zymulvh2ddgdc1t8Zea+ycMV0XmXRq8ClNVwR4iy/JNRIsuakwN2l7NIqydPYUeVwo8sx0YA283lzpfBwF52fjOTC5N6GRHf2lxjo9pjTAe+eApJ3tLtNk49mR/muSXebVOIzQCSYiojMJt98DHXigqIB/gLH1eRjqvqhtxUhpbebrsHBJOsQdKfokBUw4DaqsSZ6oASztKjRoejlMbvu1HgUcpTeNnHJNcFd6Bf12WLrwz7pOC7MdO/ivM0SSKlS8tmsOEY3l3j4cG2LJ+rA7Fhgz+TLeAgJBH2Ei41X3K//z+0mzStlXfq/xJV6BaeGgrkcsE2UkZ+0qCZJnVID63wYHpp4XDxfx7H6JfvhKJD96HF8fhuDYWfYSadaUJxhOnaGWecdgwWcPOp50DD73cbyBMbpNpoYvoKBBpmZd7V1+QobFO/Eo949Uf3OElOyovAQZ3s/Bk7tdNN05g5Ap22N/K+g2DfG/bzuMiT3ssRv8y7te/MsmpxtWaxHa5NLdp9JGD9QL+u+YrZQ59CMF8JilikSUTMm2Bz7UzHQY/EiwzxZoKzl0aO6RxYEBCD9GmyDO+gLcAeD8q8TmoBIffaYAx5PXUMmMhasbv8uIjJCgnwul1XE2UJBYbRREFNl9FW0unLz7n2/QYu1f/PSV3aSQ3GybLXfI2zjz74OJOxk9a0dcUTGe7KPQ9oxlnIEqAqyOSDawFoIVFzSk4NqI/by+FDmxPj4b+zM4VRq5NZ+rvWLEX7hC43sxhO9svfw1Ir4XYmBJ4OKVyH0XUVfqGLlLm/Q3HKiC8wvouEbtX6QdOZuw+EwUvKTpDwyJ6GFxcNsN+Xy6SWWOp64B4RPUWthFNvmDh/1rsXWz0ga+uH9xlUGo43Wsg1K6lCYLOfwottL6c9yVGyZO0D7Ev0d8Rl8kMkl71N5D6Lbc41h03i1M7jfG1hsgL0eDo8r1JD3x4MeGNNcVY+WexnugtlHOOx7UdSfEN1GbvPIeURDVYPRR33QbHUElxJpdykY2g1JhmkvPCIrwB5LxY7+HPcT+E4Er3Kbg6Qz8kslFEY+Ghi45YwWsyfwIExsWTe8975cfnMXmBZ4ClDijSnEjg9Ptkz5dT1ycgz9EfkI12WiXzYeoIDB6lz6xJ5JMvQICrGNWTVqUgw7nl4vR+c9gb0lk/YcjX4SKyynqhj6O/BgYPjwsM0BVM4ZSd0/uN3M6iZvFX2E5P081GSsl2iXXS/Hq1TQ/+gtaCVpPOAVO5KFYZDKOv0y8/Q+R0r1gYqfmcU0MPkOVe1VSC3j0UxdjwPmzTyxgWKaLJ3ah6kJ+C7FoWEi62zAjB6Ki8u3wKYqX+yOiKXud0uSvtAsD7yGOhobcaKYH5U6rCrNg3EwGTEgzW0eCfRN6puODPPL/p963AXuHngq+d2UVWBWB7nSBc/y/F+0o9+vl47ZCs+HqobHg5LEBkE4FffuH2vMXXE/LBXodFLS2Cnx1HH7fJQ/3Q31ACw4pcdxfmBEBGU96gA1IhtvYFgx+Br/+FVjjw2bSb2EYcEnaruTVT20PY1G+1uRpoBVn0wbaHKVBl/uKKMS1N+TPBlOnsBCP6HHkjaHA1aR0Wh7wIF/DZ6VTMF0MbHseo1lwvLLSWV308e45g4v+zxhicAujlzuwBhoKWj4FG5Myo="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001022 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```
