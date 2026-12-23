# [BBH-2026-1-000446] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000446` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `a77d89e4147f77f947347f1c46e15b578448d1c9c7349e2c3b780449e0afb4d0` |
| **Plaintext Size** | `3468` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000446",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3468,
  "plaintext_sha256": "a77d89e4147f77f947347f1c46e15b578448d1c9c7349e2c3b780449e0afb4d0",
  "salt_hex": "d9be43f1a6317c17557a1f01e190b1665e6e2fdd8eb1cd7597c0e5fd31a23596",
  "nonce_hex": "d1090586ed3d5edddab2f7da",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000446|2027-06-23T00:00:00Z|a77d89e4147f77f947347f1c46e15b578448d1c9c7349e2c3b780449e0afb4d0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000446 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
