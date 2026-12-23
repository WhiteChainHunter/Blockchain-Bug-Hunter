# [BBH-2026-0-000443] S0 Critical — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000443` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `f0b0c7570642c2ffb928569ff1f8ea48deadfdc58d7d5ef8f2ee4df2f43a0c8c` |
| **Plaintext Size** | `3982` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000443",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3982,
  "plaintext_sha256": "f0b0c7570642c2ffb928569ff1f8ea48deadfdc58d7d5ef8f2ee4df2f43a0c8c",
  "salt_hex": "1ff1afefce164fba762f3adb1a56558edc9611c0d01d110db21c144a61a4b818",
  "nonce_hex": "ab24c483c6c116e81fba2b15",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000443|2027-06-23T00:00:00Z|f0b0c7570642c2ffb928569ff1f8ea48deadfdc58d7d5ef8f2ee4df2f43a0c8c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000443 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
