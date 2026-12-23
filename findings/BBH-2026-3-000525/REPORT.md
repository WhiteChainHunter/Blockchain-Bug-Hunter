# [BBH-2026-3-000525] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000525` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `40669da32a996747a8a8faf181120bc96d7edf13d1cca882f34bb3e5f01696c8` |
| **Plaintext Size** | `1125` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000525",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1125,
  "plaintext_sha256": "40669da32a996747a8a8faf181120bc96d7edf13d1cca882f34bb3e5f01696c8",
  "salt_hex": "52795f5bf0379196a83ed775d1a3eff9595b078d3dd4f2b958dcda82f71d9ffd",
  "nonce_hex": "92c0b1151a92389ee8c327e2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000525|2027-06-23T00:00:00Z|40669da32a996747a8a8faf181120bc96d7edf13d1cca882f34bb3e5f01696c8",
  "ciphertext_b64": "Hj0N1e1kiEMwN0Lb0GOxciZneHcIJo/d8w8I6YqMzzR+8sYGhFAJMSQ5jgdWOWfCklM+ITU2daulhHLOPC2Hn0NRH4W0gk9cNPcYeh/B703x7vJMSWSo3AkQhg1Oi519OxoB7Bg/CCDHviqZQ4KkNiBp4EOcLsDNkmAsbALjPD0iJinFjK/QOnFrWfAWS8UzeyEYMOmwgt/8dwt2GzmtWq907HuLLYuv94/PkhLtgcj1g5GZg70cQTx503y6n6m9YoasSQwhVBECNylrScl1KS4mHvTkma4eAxmnYn/s9B580YH8tChPZeR0ZQXWOFGrE3dK3dY5009i9es8FNJlPeZ7/PkNgeuMn69ArQUYMtflb4nGV6qSj2VxBWW07hxKsU/DhqAP/ZKl47oZsrPCGKw2QdZQSbBHBazdHAYwVSL9zWKzE3Xx2+acWGfDkmvpleZy0hdC6O6808+Qnm+AqxtKMfWvJMoLsJofSzRzllJcRTV2RQ7HksGPrDgq99mJOp/rJRA/ee0TgpLZNoqCmANRY3kLmXUP5E2boFEPGhDY9GN7bOVHbjbJmQRTSYX0/5cWd9c7j4xLGq6pEbZ2hCINw84rtcpXqpBCKOE7A6qycUzCN59PJ3zusjqgdeCHHL3gIs+E3l+BBkAFO4NjcRYbkDRyX8apyBM5hcQmA+P9Nv4NQuQzl1wvnQMq/gknDEWtrzMGEf9kZSw9Frp46i0ER7niJOs1vOTm+AmvZEnJtQEpn/AGFZlsQtXr94Qm82lETpoqpEbbeT7bY8kuxAHmc7aDV5g9mLqxQ0Q4kij3mx4p6g2iNGxfynETXYgdcu+5sPdNCjwOp7fierSW2ABTtUlV2WkWKnCuv6oHhOOv2Kp/unajbjdKz3jC5RBploVl25HUMJ9/Ko9IWx6OzgTqcRKjbqBfpBU3vdETUZ+5VRSkZSH/3/ujYvjkj8OtjmO1Xm6aSdv8oubG6tOPLHjd4pTxQW+xoGS66k1rbvPmqezygskfK2u8RgQgC/20rvHt+sXh8Rfi3JWMbJAjxrvNz8phZEVDqg9FOVSjI0FsDIzuFLgOzWFvUbIftm1gIUlld4TjCO5TJrsYYIPw73Ce4M9W+r6NUUoj25K3Pxfupe7BlMRnAqkW5IdH2xSgrR7LU3WA6q7VmNVLhvsTCeQRjOjgb5UjQU3BjCnfGR21F6dwr4UMCrLob8FAHYEoJINfK05LgR7lpJPPA7r4Xe18sILUzV2yGBeiCk/4g6iXK8/czzKSgAlV03PM00zcwCwOjb55X+5hqh+yoXT8rcMPZitczqT/09AwbFzpXn3Zs+9dcCCVrJQcfr26pAaAoXQ3Fsf4lIHD2qWRHYicfoFko8AUepUSat4FUZ/Teo8DSMJTTDUEDvCmd7XxJpxtsMyujqciymoAQSBlZxJQLm8TREosDrSY0zQwXrSLVyQNEZ+1EO2d6Y9ik7wnZOpoJxMccQalp0cW5GJceEt1zYa+/lwHFiZ1w+GkZZJkHJWI1nR3Kg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000525 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
