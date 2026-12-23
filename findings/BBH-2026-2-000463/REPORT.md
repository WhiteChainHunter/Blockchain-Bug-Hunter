# [BBH-2026-2-000463] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000463` |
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
| **Plaintext Commitment (`SHA-256`)** | `206611c210818ea4d70ddc9ff79c8ffcc305c1ba882c2c0a15345f20b72ec8af` |
| **Plaintext Size** | `3527` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000463",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3527,
  "plaintext_sha256": "206611c210818ea4d70ddc9ff79c8ffcc305c1ba882c2c0a15345f20b72ec8af",
  "salt_hex": "c4499bdd0c8b953087e7743b50bed106ebbcef5a8cb18be07869229d8a9a770c",
  "nonce_hex": "c740c26b5e10bf96df3ca4f8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000463|2027-06-23T00:00:00Z|206611c210818ea4d70ddc9ff79c8ffcc305c1ba882c2c0a15345f20b72ec8af",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000463 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
