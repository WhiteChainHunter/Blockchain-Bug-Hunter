# [BBH-2026-3-000477] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000477` |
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
| **Plaintext Commitment (`SHA-256`)** | `7bda72ca5dae4fc8966beaee67ea82c0baaeb8915757432da79c7e7a9cb415fa` |
| **Plaintext Size** | `2484` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000477",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2484,
  "plaintext_sha256": "7bda72ca5dae4fc8966beaee67ea82c0baaeb8915757432da79c7e7a9cb415fa",
  "salt_hex": "2c427219717800663cfd48a24ffbfa79dd5a0587895d48c37a7567b0993b41c7",
  "nonce_hex": "9f5276ed2834ecd047e9b270",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000477|2027-06-23T00:00:00Z|7bda72ca5dae4fc8966beaee67ea82c0baaeb8915757432da79c7e7a9cb415fa",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000477 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
