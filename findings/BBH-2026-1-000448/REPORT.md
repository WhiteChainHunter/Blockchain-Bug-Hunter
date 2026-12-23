# [BBH-2026-1-000448] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000448` |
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
| **Plaintext Commitment (`SHA-256`)** | `2f08a3422c41d8fe833097b97d7791cd45baf32a6a75ba1684c50a018cf7f651` |
| **Plaintext Size** | `2954` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000448",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2954,
  "plaintext_sha256": "2f08a3422c41d8fe833097b97d7791cd45baf32a6a75ba1684c50a018cf7f651",
  "salt_hex": "ad74bcd7f9dfff02dcc63ad0476a9e77d76a2ba5a2fa75bf57393e456dd40838",
  "nonce_hex": "c0397dd55fe3b560418cfd5d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000448|2027-06-23T00:00:00Z|2f08a3422c41d8fe833097b97d7791cd45baf32a6a75ba1684c50a018cf7f651",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000448 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
