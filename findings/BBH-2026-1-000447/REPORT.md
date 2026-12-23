# [BBH-2026-1-000447] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000447` |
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
| **Plaintext Commitment (`SHA-256`)** | `d25055594416e9bd83067d73adf6a20c06c6ff1f5b9ec781ea316c016fe2d40a` |
| **Plaintext Size** | `3160` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000447",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3160,
  "plaintext_sha256": "d25055594416e9bd83067d73adf6a20c06c6ff1f5b9ec781ea316c016fe2d40a",
  "salt_hex": "04e864ef6e7e759a2573881133ad9f39df84c02ec2b57009c6c8615ffcdb8d4d",
  "nonce_hex": "9b6f298dfad12fda5c443bd6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000447|2027-06-23T00:00:00Z|d25055594416e9bd83067d73adf6a20c06c6ff1f5b9ec781ea316c016fe2d40a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000447 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
