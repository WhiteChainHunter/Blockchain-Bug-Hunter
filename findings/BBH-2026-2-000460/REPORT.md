# [BBH-2026-2-000460] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000460` |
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
| **Plaintext Commitment (`SHA-256`)** | `bd5a6e40d29718bedd1bbd6eb67bea146276ec1794413662f3234dad989559f5` |
| **Plaintext Size** | `3290` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000460",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3290,
  "plaintext_sha256": "bd5a6e40d29718bedd1bbd6eb67bea146276ec1794413662f3234dad989559f5",
  "salt_hex": "6e72631787707fbd96bb4d54d6866083954009251478c62047570c0ea63a2005",
  "nonce_hex": "0820b860eb7ab50a27916612",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000460|2027-06-23T00:00:00Z|bd5a6e40d29718bedd1bbd6eb67bea146276ec1794413662f3234dad989559f5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000460 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
