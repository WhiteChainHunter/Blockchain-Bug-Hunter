# [BBH-2026-1-000445] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000445` |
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
| **Plaintext Commitment (`SHA-256`)** | `b4b1d5a3839e1a88c412558682febe5326c7a81b99b40e7768fbc53b83392ece` |
| **Plaintext Size** | `4500` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000445",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4500,
  "plaintext_sha256": "b4b1d5a3839e1a88c412558682febe5326c7a81b99b40e7768fbc53b83392ece",
  "salt_hex": "59cd5efd5d6a2f2c43ecb8e1b36ea76ae721de0890dcd1a029793e51d3067a1e",
  "nonce_hex": "515d274984279c9c5cfa1c08",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000445|2027-06-23T00:00:00Z|b4b1d5a3839e1a88c412558682febe5326c7a81b99b40e7768fbc53b83392ece",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000445 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
