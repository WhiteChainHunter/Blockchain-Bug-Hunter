# [BBH-2026-2-000464] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000464` |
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
| **Plaintext Commitment (`SHA-256`)** | `db52aa37b967e4cda9e34d1b8bb7a39dbb34bc5304ccb8edf5e2c4afab171567` |
| **Plaintext Size** | `2945` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000464",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2945,
  "plaintext_sha256": "db52aa37b967e4cda9e34d1b8bb7a39dbb34bc5304ccb8edf5e2c4afab171567",
  "salt_hex": "88c1b46c25b4514b9047d03356ac81e5864461d4b3dd856506b19237b86a1ad5",
  "nonce_hex": "c7e5d681577c65f3a2f5ec19",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000464|2027-06-23T00:00:00Z|db52aa37b967e4cda9e34d1b8bb7a39dbb34bc5304ccb8edf5e2c4afab171567",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000464 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
