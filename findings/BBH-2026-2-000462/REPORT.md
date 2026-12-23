# [BBH-2026-2-000462] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000462` |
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
| **Plaintext Commitment (`SHA-256`)** | `03e6c8176bcac2787713c27b303f5e7fcc63667600fdb175744022d0d3974a2a` |
| **Plaintext Size** | `4577` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000462",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4577,
  "plaintext_sha256": "03e6c8176bcac2787713c27b303f5e7fcc63667600fdb175744022d0d3974a2a",
  "salt_hex": "efe0b7c7c6baf593e1fac41a10ce604ae8ae55d595e0d35848a65b00cdd30145",
  "nonce_hex": "eaa6dadaa843b6758cbae5c2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000462|2027-06-23T00:00:00Z|03e6c8176bcac2787713c27b303f5e7fcc63667600fdb175744022d0d3974a2a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000462 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
