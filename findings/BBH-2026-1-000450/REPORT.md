# [BBH-2026-1-000450] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000450` |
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
| **Plaintext Commitment (`SHA-256`)** | `d52cbeebfe1b0f0ca9ae71c9dd4764acc42707f259a2ae61dbb234633c9f3f55` |
| **Plaintext Size** | `3389` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000450",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3389,
  "plaintext_sha256": "d52cbeebfe1b0f0ca9ae71c9dd4764acc42707f259a2ae61dbb234633c9f3f55",
  "salt_hex": "614b7b1403050f072bda57156fb4a66af9a5019dbf60584a746ca9d1344c0c19",
  "nonce_hex": "fd2cc958309d84cb98d159a2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000450|2027-06-23T00:00:00Z|d52cbeebfe1b0f0ca9ae71c9dd4764acc42707f259a2ae61dbb234633c9f3f55",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000450 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
