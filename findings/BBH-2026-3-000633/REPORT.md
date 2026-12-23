# [BBH-2026-3-000633] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000633` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `545795f4c615530972441abdbd9ffcffb2a8e97c536afaf78c8fcf65c475a5a5` |
| **Plaintext Size** | `1450` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000633",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1450,
  "plaintext_sha256": "545795f4c615530972441abdbd9ffcffb2a8e97c536afaf78c8fcf65c475a5a5",
  "salt_hex": "d11a5a41f2e7312f890faf6ef794b94bff672a64ef25c57381bfd44cdc025696",
  "nonce_hex": "708aa96642ae955f0e7952f9",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000633|2027-06-23T00:00:00Z|545795f4c615530972441abdbd9ffcffb2a8e97c536afaf78c8fcf65c475a5a5",
  "ciphertext_b64": "flxiMBIEbdHEeTHCm5R66npSBYkSdq7LikUYjqCwC0HJNxajLKF4yuy4KjAL/ZnPmDLwP8Z3Swo5I5vDtDI6l6RXk/w6oztF7QkWQ1DR1zw1ZxE8fI2wCO4ZlYX4u7xX67RAFvSplpyZSAZAc+xUE0/BEvhxBA0YXj4o/IoaXLxNcLqDl86IEnNPMFpFAnotPynzRxB9rtQTg+aDI2aVrgnHiCgf57IKK100WBh1XtAUYASquqsXVK7LTNHigmOXkZ2H8dW0ks9R+UR7fyHfZ6aNnkuhF6p2AK0h4jwma1yZ1QT2CJFugF6++S6KvQtknBxUlxPp2+GKMKU5ERQ8kaefkIsnUvg8duI9nGiRqc3EcKlXN+kxFpuZ6uDYLloYENQxUhmvhRSO79uK2S/ePBiIfKGqLjgRfApNaZS/2JkiM+SMhtQCGPUdVretx6c33ALSILlhx0WD49A3luSTf+t1oJeT2mri0X8tHVhFI8e6yxg8pC437Nn2dXNsvnYttcrhiIl2ChRCS3VK5R33X4HIjd/XW8gweYoMM6W5oi+PKO30NAUrJQFLEgOTl/xC1wCceOgVozeNhUB+KzCoWrkbFNMPA7IHWi1vcxaAMjkarltxF/Q8TMjbyKi/uVnzytlhEl3u9n6NImeeQuptuuqfCTfSnta8mIiO5RjNB1cnPeidNfJojShvntQ0KRcknI/sTfnVUvh3aGKVjabxbObh5zHjQcW54W6//+pvrf2Jce3FmVDkDfyD2rlwf6knMMJA0o46wBmYLV0kxwHw1nDxj4Ml2Ae6FSJgdSxKsaqd+QfOBLycQIed3VdlACIVVbr1rUWZTYdnK3otBIPCdvriJQbxLFhkpelBw0KhE8bMV2RZsnqcuMmKDdfcS40xWh14xu8DUejgv//685fahzBHyke8qPW2BLgqXYNJr9/9vfCNa2wV5CZ3vYgkHAMqXP20xoUMFJNJplE9Ver792fc3kPBbg9d9a8rWaifHi1AJTg+z7eKGecvWc9cY6+gODtsrYC6MJXc5yOfgRpU2gi2IuBROPoUoLVcCynehmayM12sONpymLKGpg5+VzlEG4BJAJrKbFaHZfbKqQeEiAjm43aw8z97lRHMpd40JlLkyTf4RaV8v9PD0ZRYzNuOkeUkbvwwTnfxzn+MKc/H14DBFFFg/GG8Bh1E2CEAfyQCHZR9JF2G64rB4+XOojUEhUys/qvxtNno5GI5oNwIVEHTyE5xP5ru3Ml711aLg9JLpdX/C6Sdu9ot75vcg4MFhCDFKe9lO4nCY+oCKMm9I3TrbIhcfEKNep3yC1NajxpfTS0p2paACLLUVXvqIqJIgXAefrA3ar3b6T9RclOiexBVX/ZKHJ4oOYdcpPR+N30CIDYX4rCiaV0e4PNscB1pfNAFAn3njvlbvWgIrz+khD94pa8Xzox0/6dPkBnLOszQdyeD7tKlDGl8D0Z1vVFjYX2uukoctlirxxbRWJjcb4mRX0WA3Smh9bOQp//8smlSWlZUu2Wk/+S0DiERNbMAB93kZo1HIR7cOjOBafrRGM0rtYVnoe3foE4gpTvetDO1Ut4e5+ifrm1Y3v/zvz9kpdGARHvi0NFzUKcU3CVddpsrGudcBi5PNJNTHFEko5DzMgW7VnDuwjPX3NwwTnRCB3skIfqnsNxFld6phR8+LcUUaE0SLqtjJS3pYhsZajDWNxslGo8WndjL5FQxolTIfbD2YQvCUxmzt7enwnAEnUDxh6HUSVowZ78mO4u2oAVzYTBj0akOBlKaRi3BriOdq6VHGlQGbrfvluKFo/Fk1LLniyrzKHsmL3tVQFX4McALLLEFAE+93nf4TtrDxPdVpvrLdVdJ0tyMaueLgNuN4qRvgV2Uk4ZKo/7HD7Ii40ld430gsdm1nIpxjiaLQRzFun9hZOMAB+/8tFGMEeoMIqze63b/B7TIUi0="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000633 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```
