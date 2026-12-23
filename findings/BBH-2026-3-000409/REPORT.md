# [BBH-2026-3-000409] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000409` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c2508a294397ec349cb20bb90f8b5930f4f5a657b0f62fb640e1151933d8804c` |
| **Plaintext Size** | `1068` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000409",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1068,
  "plaintext_sha256": "c2508a294397ec349cb20bb90f8b5930f4f5a657b0f62fb640e1151933d8804c",
  "salt_hex": "d3486396bc0ce5afb853f80094ce7807a89aa34b7a857bce6315e1c8d892bf32",
  "nonce_hex": "ade8afec8da8c8ddc762914b",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000409|2027-01-07T00:00:00Z|c2508a294397ec349cb20bb90f8b5930f4f5a657b0f62fb640e1151933d8804c",
  "ciphertext_b64": "lBZiM4yKeMvWhGPuf4QQzAn2MRcdB3nWW0ovDmiVC0Xv35pbU/3aYZQtvUBlzaPgCaGLGD0Fwuy8co6omxumDRu+bA8C/HlUDvzvGvgZ9VBxS/Se2bTHKG1eh1Y1mvwDt36SK6WC6BL+b1TK80d6BA/BLRgjGiZYTSliH4SB1DqBHzcwkcu/StE9aVsZB4h1sDw0ZWGagDl4aoVZ34xRpEX4fb5nYEYB7EMoBQE6YKzIebOf9cqGcB0g8SuOwSNPvSLjMaN43KPpZOuI9qIj2c3YiNT911XiQDWrtuYJeX4GWMXEnvdg3A3Q2j0ygy1WfYozCqi8lcCrPzWvsxINS7lo0Y5hTvaRx547oK7tIw14uZu5oR2Qopedqtxia06e+KOgQpCKjlMzU7uDNdRzPunSDYnu/j22TDaMx3qyC8lY56jsSAkFlDzalpWaF/xuuHIzyoGsy5T85sR1Eaz3o7lZ7FNp5VLJbRv/4MfBTrAI9q7XhLywxZl1MYzWMDjWedZX2r7QxfxDkBZhDnICfprFnr2eMU043KC3orD9sFiMrbjkPc0hR9ezQIuHHJln16sMuV4DuedL3rHqNQJHAGiPPJVt53IPy/H0EPENyl4JAJIIlG9Yiv+LsW2InEVByQgy7zgzO5YwdDJgW+TYxxVWtDvjLXg7ppzgRnWavGnSPiuHeqX2hkb/6bD+bcJmbPAo3r4QZsh3ma37IHltvcsc9mhPirS2sdYKoYM+oB6hrLg6FbhnnR+Z8hjnPld0Qg/9e62V4PsuE2DakdQwHesAwAlIoXCVQCFM1aR1ib/ngHjnu8EWe2ARERzwyVSoLFZiS+cBZ9Aiy57ylF95pZ4Ds486BOG7N9COsb8N6n4wsfwvFT3aOIPz6Ii0ypC/qwLv6ayvD3bdrtYYvg19zBIuyIkuTX6k9ddU2VihkNqQJx5pX4dgt2zwZI0PykN7JH55ujQyJx2A5kDCUDPWwMchOogZ/3rF/KtDXUVUqe+A8uHu0Er3XKcz6fqRTQuJ6WLc1ISYbpTEN9khZMnsbGrAMN/1xHRgLT59eIM50ObuH91njnZsb0OWKeu8ibrCPlBExzZrPH6VqS01G8nF3UzCIOZYgUj4NH8CEdKv9lg35CIWdrVzGkUtqHjU/Xo8EBpO7jtmUOaMlhidELFZ162xLXmK2/TntGAekTRn6Nsg6y4QHvqa5RgoBwDlkwY6FpRdLAM2VrZuLgzm0k/JfEZOD0HKB496FjwYS+cV9mvv9r1Lsuh0gXOUAxoNiep+GZMpIAgXc3n0slbCd9MmiaG2QGtXVX1m4vILdbju9uTdGfMEJ+ZHFdBQ7D7y6ivDyfbW2b7kjo1Mu5ksff/+85DL9tQ/h9XxT3wUFX/OOu/X9FtZ/J714c934CoH3rQ2+bfi9hSAJbi6XJZu87vj+bTYGbguEYBxlr5Hmw=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000409 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
