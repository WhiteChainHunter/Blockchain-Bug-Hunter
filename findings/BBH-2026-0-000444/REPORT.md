# [BBH-2026-0-000444] S0 Critical — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000444` |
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
| **Plaintext Commitment (`SHA-256`)** | `5f4785d7acf37dad350e8ce33a2b97dce8a0252d705126c0520d0377de5162d2` |
| **Plaintext Size** | `3918` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000444",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3918,
  "plaintext_sha256": "5f4785d7acf37dad350e8ce33a2b97dce8a0252d705126c0520d0377de5162d2",
  "salt_hex": "214c35ef0f56d79bf188056ef3286bc30c25d15e647ba76492441b91f6e85e73",
  "nonce_hex": "1d2037c0bea010c89a8ef57f",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000444|2027-06-23T00:00:00Z|5f4785d7acf37dad350e8ce33a2b97dce8a0252d705126c0520d0377de5162d2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000444 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
