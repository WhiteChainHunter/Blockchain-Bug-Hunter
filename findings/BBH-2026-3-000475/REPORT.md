# [BBH-2026-3-000475] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000475` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `3d255ee2b4c4675441cc9dc4768c0848755862fb36fe589ef8acfa587357bc80` |
| **Plaintext Size** | `2309` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000475",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2309,
  "plaintext_sha256": "3d255ee2b4c4675441cc9dc4768c0848755862fb36fe589ef8acfa587357bc80",
  "salt_hex": "62c229b087a3406e12614cd67c45a48d44b9afb7073456a35a9306696556cc36",
  "nonce_hex": "cfffa3a15be05665cad13913",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000475|2027-06-23T00:00:00Z|3d255ee2b4c4675441cc9dc4768c0848755862fb36fe589ef8acfa587357bc80",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000475 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
