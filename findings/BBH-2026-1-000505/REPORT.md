# [BBH-2026-1-000505] S1 High — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000505` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `b8430b0434a3d8e86c1a8807349f70cc4d46994c183b6c219daf4921ea77c166` |
| **Plaintext Size** | `2913` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000505",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2913,
  "plaintext_sha256": "b8430b0434a3d8e86c1a8807349f70cc4d46994c183b6c219daf4921ea77c166",
  "salt_hex": "1cc186b59a5ba231ec97faf9661428ade358deecc6681a2341290fe9def7667f",
  "nonce_hex": "da6d354b07717ec145750e2a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000505|2027-06-23T00:00:00Z|b8430b0434a3d8e86c1a8807349f70cc4d46994c183b6c219daf4921ea77c166",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000505 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```
