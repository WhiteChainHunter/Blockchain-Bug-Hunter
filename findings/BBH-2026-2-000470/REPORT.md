# [BBH-2026-2-000470] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000470` |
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
| **Plaintext Commitment (`SHA-256`)** | `99e0ef7d70071352025ebdf33e997552c5b1def5c519d0be6a5fdd62d8790b48` |
| **Plaintext Size** | `3326` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000470",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3326,
  "plaintext_sha256": "99e0ef7d70071352025ebdf33e997552c5b1def5c519d0be6a5fdd62d8790b48",
  "salt_hex": "5fbf45bc711361c13ba9968e1870418c75062168cd86191ec2c329542c8bcc58",
  "nonce_hex": "7ee2a274cbc2ec14cf36f0b6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000470|2027-06-23T00:00:00Z|99e0ef7d70071352025ebdf33e997552c5b1def5c519d0be6a5fdd62d8790b48",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000470 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
