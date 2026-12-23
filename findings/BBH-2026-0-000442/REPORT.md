# [BBH-2026-0-000442] S0 Critical — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000442` |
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
| **Plaintext Commitment (`SHA-256`)** | `966b24747028e4546839648ad98a4b9d6458e5adec200f26ab3cdb7cf5e08954` |
| **Plaintext Size** | `5390` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000442",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5390,
  "plaintext_sha256": "966b24747028e4546839648ad98a4b9d6458e5adec200f26ab3cdb7cf5e08954",
  "salt_hex": "2396422b3204d7cb5573df9bb666d0fb12d8de29078fdafd5dd0306b7c537441",
  "nonce_hex": "7baa6b4e5f16a1e9ad9313ea",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000442|2027-06-23T00:00:00Z|966b24747028e4546839648ad98a4b9d6458e5adec200f26ab3cdb7cf5e08954",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000442 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
