# [BBH-2026-3-000476] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000476` |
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
| **Plaintext Commitment (`SHA-256`)** | `519b668db4f916465d9d4e973df08ac6a6e8cb75e1f82be2671954918fdda0e6` |
| **Plaintext Size** | `1813` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000476",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1813,
  "plaintext_sha256": "519b668db4f916465d9d4e973df08ac6a6e8cb75e1f82be2671954918fdda0e6",
  "salt_hex": "9414da5631cd98d9e0a487dd1485479c2d9c32e3fb4c5292bf5f6031f643fe7a",
  "nonce_hex": "d5017def52a6114109b62edf",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000476|2027-06-23T00:00:00Z|519b668db4f916465d9d4e973df08ac6a6e8cb75e1f82be2671954918fdda0e6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000476 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
