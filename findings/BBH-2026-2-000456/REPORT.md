# [BBH-2026-2-000456] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000456` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `b5338cf69638d014ba0870bca6d52ce5d443b0e1c9baf86eef03b46000512c9f` |
| **Plaintext Size** | `3974` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000456",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3974,
  "plaintext_sha256": "b5338cf69638d014ba0870bca6d52ce5d443b0e1c9baf86eef03b46000512c9f",
  "salt_hex": "ae7a360316690d4fba23fc2fdc5f64a9ba951738c8a542cb381fbd265d1a35d6",
  "nonce_hex": "464f1ee0dca99f46c3a944b9",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000456|2027-06-23T00:00:00Z|b5338cf69638d014ba0870bca6d52ce5d443b0e1c9baf86eef03b46000512c9f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000456 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
