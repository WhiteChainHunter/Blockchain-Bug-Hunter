# [BBH-2026-3-000472] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000472` |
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
| **Plaintext Commitment (`SHA-256`)** | `b7d85b818db987b6d5957c7450e661a622906d7bcf7b196bd80b66986336a0dc` |
| **Plaintext Size** | `3108` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000472",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3108,
  "plaintext_sha256": "b7d85b818db987b6d5957c7450e661a622906d7bcf7b196bd80b66986336a0dc",
  "salt_hex": "da820ca83a10dbbcb1d6a12bd98ceae2ba1ff8342f030bad811209a3fa05e5bf",
  "nonce_hex": "9dd77a1a4af4ce2685a2c37b",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000472|2027-06-23T00:00:00Z|b7d85b818db987b6d5957c7450e661a622906d7bcf7b196bd80b66986336a0dc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000472 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
