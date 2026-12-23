# [BBH-2026-2-000471] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000471` |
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
| **Plaintext Commitment (`SHA-256`)** | `cff4e2f3ef8087ce6096e78520081c7c24c2c1d0c77e2203146a33ead9023721` |
| **Plaintext Size** | `2555` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000471",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2555,
  "plaintext_sha256": "cff4e2f3ef8087ce6096e78520081c7c24c2c1d0c77e2203146a33ead9023721",
  "salt_hex": "994d25db5d1db6822db51d7f3cf1edf3c843c6c8d5f9265ea9f19a0afecd5adb",
  "nonce_hex": "62082c8bdc172b88d0651c09",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000471|2027-06-23T00:00:00Z|cff4e2f3ef8087ce6096e78520081c7c24c2c1d0c77e2203146a33ead9023721",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000471 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
