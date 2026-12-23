# [BBH-2026-2-000453] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000453` |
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
| **Plaintext Commitment (`SHA-256`)** | `ec607eae1c815eb2cf4e933b4c3ca44a598b04ee7aafc857e4c3b045ed920c5c` |
| **Plaintext Size** | `4210` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000453",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4210,
  "plaintext_sha256": "ec607eae1c815eb2cf4e933b4c3ca44a598b04ee7aafc857e4c3b045ed920c5c",
  "salt_hex": "5a2de3b51b652f4f1b2f545aa8de4a5b5638038c8e6020bea6d813d8ed92b539",
  "nonce_hex": "d64f85e6ac41e8314575783e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000453|2027-06-23T00:00:00Z|ec607eae1c815eb2cf4e933b4c3ca44a598b04ee7aafc857e4c3b045ed920c5c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000453 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
