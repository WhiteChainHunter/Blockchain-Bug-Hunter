# [BBH-2026-2-000458] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000458` |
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
| **Plaintext Commitment (`SHA-256`)** | `902328c09a4208e7958b7816a18165e046856eea8827d3d5573d10bc8e4de7e9` |
| **Plaintext Size** | `4451` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000458",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4451,
  "plaintext_sha256": "902328c09a4208e7958b7816a18165e046856eea8827d3d5573d10bc8e4de7e9",
  "salt_hex": "cae6c6a8b411236c6c0970042bb74653b44a3b6ef98a9f72de3e05c6d5dfd73b",
  "nonce_hex": "b2e458b4e13bbc9c5a76f238",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000458|2027-06-23T00:00:00Z|902328c09a4208e7958b7816a18165e046856eea8827d3d5573d10bc8e4de7e9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000458 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
