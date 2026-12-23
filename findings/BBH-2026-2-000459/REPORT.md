# [BBH-2026-2-000459] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000459` |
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
| **Plaintext Commitment (`SHA-256`)** | `af484ffedc9aa53d814ede16ab71216d8362c0d6ab98d00d5016a67bc8a68394` |
| **Plaintext Size** | `3241` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000459",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3241,
  "plaintext_sha256": "af484ffedc9aa53d814ede16ab71216d8362c0d6ab98d00d5016a67bc8a68394",
  "salt_hex": "395f7530a4ae93de3e07984f8cdd48e095de49d84d52676ae89be133a271f764",
  "nonce_hex": "35d34202ceb18b426c5ba901",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000459|2027-06-23T00:00:00Z|af484ffedc9aa53d814ede16ab71216d8362c0d6ab98d00d5016a67bc8a68394",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000459 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
