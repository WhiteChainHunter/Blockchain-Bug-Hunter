# [BBH-2026-2-000457] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000457` |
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
| **Plaintext Commitment (`SHA-256`)** | `4c23b85de381c65ee4b629525581893408c0d9afeddb3dca3b5757d339331535` |
| **Plaintext Size** | `4964` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000457",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4964,
  "plaintext_sha256": "4c23b85de381c65ee4b629525581893408c0d9afeddb3dca3b5757d339331535",
  "salt_hex": "7ea5d56d159eb6b37909da95463729da1f6fb77c1c4304d8755f22cc089a5dd9",
  "nonce_hex": "3b6a5397f5492055fbf35979",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000457|2027-06-23T00:00:00Z|4c23b85de381c65ee4b629525581893408c0d9afeddb3dca3b5757d339331535",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000457 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
