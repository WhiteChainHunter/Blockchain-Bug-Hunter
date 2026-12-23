# [BBH-2026-3-000474] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000474` |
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
| **Plaintext Commitment (`SHA-256`)** | `7c413066424ec5046e23e43f3a20a329cfa22545cfc1603c8cf7d07c32c530d9` |
| **Plaintext Size** | `3944` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000474",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3944,
  "plaintext_sha256": "7c413066424ec5046e23e43f3a20a329cfa22545cfc1603c8cf7d07c32c530d9",
  "salt_hex": "72dcbc996d76b85f977f2f9165bca16bd1c7dc70825e243f8f2ae688508c9d60",
  "nonce_hex": "7ea20ee3ebdd04fec65f83a9",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000474|2027-06-23T00:00:00Z|7c413066424ec5046e23e43f3a20a329cfa22545cfc1603c8cf7d07c32c530d9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000474 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
