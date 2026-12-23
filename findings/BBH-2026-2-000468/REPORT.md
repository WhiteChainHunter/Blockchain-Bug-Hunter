# [BBH-2026-2-000468] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000468` |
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
| **Plaintext Commitment (`SHA-256`)** | `595e7428e3a1aae5f0192950c1776420dfe09739f8e033e613ddae3d0a532201` |
| **Plaintext Size** | `3355` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000468",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3355,
  "plaintext_sha256": "595e7428e3a1aae5f0192950c1776420dfe09739f8e033e613ddae3d0a532201",
  "salt_hex": "d200c9d1d992efb4404ea55a122b0779aae36c34e236762cf62f04b5b29ef232",
  "nonce_hex": "f114a3e06d004412bfe282e1",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000468|2027-06-23T00:00:00Z|595e7428e3a1aae5f0192950c1776420dfe09739f8e033e613ddae3d0a532201",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000468 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
