# [BBH-2026-3-000478] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000478` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3r75-g96q-v48f](https://github.com/Conflux-Chain/conflux-rust/security/advisories/GHSA-3r75-g96q-v48f)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CFX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3d5b7277fc3dc97c59e5b1b230a0f0ce6cd08f8b0d45c0e6a809dd19cc27464c` |
| **Plaintext Size** | `2308` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000478",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2308,
  "plaintext_sha256": "3d5b7277fc3dc97c59e5b1b230a0f0ce6cd08f8b0d45c0e6a809dd19cc27464c",
  "salt_hex": "61cd4d739e329c9273918e921090d2e3f6d0867890ec9c5a8053231703ac5141",
  "nonce_hex": "ce40d762c25b21c03d3adead",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000478|2027-06-23T00:00:00Z|3d5b7277fc3dc97c59e5b1b230a0f0ce6cd08f8b0d45c0e6a809dd19cc27464c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000478 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
