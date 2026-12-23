# [BBH-2026-4-000528] S4 Info — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000528` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `9ffd99485d01737d95cb31789e78bbf60eef3aeb9fcca650c8f0242f06d91414` |
| **Plaintext Size** | `1218` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000528",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1218,
  "plaintext_sha256": "9ffd99485d01737d95cb31789e78bbf60eef3aeb9fcca650c8f0242f06d91414",
  "salt_hex": "b52d05c3286d6a29c9cf15ca49afa7f935952fb3aa0a4ed5dad2b43a75650c36",
  "nonce_hex": "6b9db9d85164fd41576fcf31",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000528|2027-06-23T00:00:00Z|9ffd99485d01737d95cb31789e78bbf60eef3aeb9fcca650c8f0242f06d91414",
  "ciphertext_b64": "lKO81Y6x+1Te6pSpoCEzETcz7DR4eIaYPctw1jWnKA3rBl44eK/gWcwBPLX8/kt/s/NRm6p6HsdveKbE59Sm6ZJFLeVwRkTF4lg2wvF48x6OwNNP/pK6WP5cMDLgaJStHQwbTz5Q9Y51IGNsCyl3lenYiy3ABvzRre0uKHwCD1oeqppVmhRAtTpqSyEMQwTTOrU+U9XYAAVGAKC3FXoMrabfiGIlvabJRLSuvcu/q6pgfZy4MMkLn4Hj4vVXJgz3tLLwrXn0SlIgMklV5TkpXY7xcYoi0Kyo+FBVRtGy0UHFKws0ioJtmyM3crexVtB8W7pW5Rt0YDTax4DhWhL3jpDwPisR9OuIVjJ5/Rkvak39tTb7OlSJvYGKQLMAy7vpsgAyLSFrFMiVcI1Lr9CGhREq66SMc3A+TNdxo5vr2bZ6KmvgTxCe5/DYaR5oPpQVDRu2Sm6c3J6UJ6IPaCvjQIeLx8tnZtBoo4yDNaZzhTodBHmJFWF5Eyh4P3FBPdrqr8BPsDSWgwHRAcVCwRKhsDEzX8DwTckf/taQOXa4vJoE44suQT9Ac8l0HJNODQZqYNXzlkUPtaLPHdU++j2b/dj+OaA9rqpRtGWgB+Pae1ulqhY6dvnY/UfuW8bJ8i5qAghhF8dhW3yLlUE7mPi5e0ZAp6J6zwTITn21G3DXaiFqG+VnfsChoi7umaSVlmE1KwRfXR6BQQR8mtMPTSjQLWfVsuOu6rCqtFCWnXIOaLzHgFcEZgKHKZv1OGnOL1tOhAx/NDjV8QyUFL7q6Nq9wSR9xkHMmJTas1SwC1QArnv4nr6U9B81c3nndL1wnfkB1troCkPYG5hF7GTkSIu7rVd/gwKFbj5BbZsM+163jziu71gdumh2mt8NDNt2XlEbSAnmR4kzhc9BbM23Tv78cME++SXvQ2vIfTTe7UsnJKBjTvcwgtKXIFXJhwJ8/NcUo53aWzZPkAJPTi/UukaFE4j+0B9E8y8cwBD4CYqL/WRughdqAZysuLLEigh7T+paSAdpPuwjHTWskRc2goQaO8uKN151eFTzEbHaTXqFXx7+iGJ+QupPeOTldS2Mu3ABGFPVVdu43hYcF39/SA27L9IVPXvOTYpwSm2Uobd+uonHS9jhqEBDJoRvCJ/8AJZVU0fZs9Tc356mkLWoPiMJpVv3pB/TvLDV3aGrSC3lLfEiCuPUZKgjVxPppO077om0mb9t3fNh7DSbVDObA/QgfQXF6PAOB1ExCuu+nn4EwDh4egtjtDSaXKvei1uUnaJGhwaYklVQgQ8lCxmjX2Y8YDOL3DVVo47g4mE7rpzgXAs3QR4AbO7yOcTZoaCY9/A9oBbnm4eaHQzSrd0O9/7aPK8yq4/z0dPMAfvFWPrkjTtTIxz5b6K4sPitQ/ey4fmXOYBEBkjbBTrlmmLgD1mCzH8vrnYchku7qF2TbmC9gT7vv8+tNIFvViEVjOuVNwbe+jGwxeZJ+4Eqa9xm03D3J4v/P8n6/10hN4RHlG4Qho/1K2dLotU308idTzjd3e+DWJtpT+baT/vA/H2v9hjttC+LIv5xc7+CqVJ+lBBUzLJ5ZN1QSlZ8xtZQmU6myFXC2eXV4pWZo3rcV/JCBbZcBAXjGBCV5lwTOBOD2TASXrK9YA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000528 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
