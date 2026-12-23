# [BBH-2026-2-000467] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000467` |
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
| **Plaintext Commitment (`SHA-256`)** | `2e848ed8a3cfea8ba88d2c6ecde1f5ee4ab6d561d0a306933fcfcb5015028ca4` |
| **Plaintext Size** | `3020` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000467",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3020,
  "plaintext_sha256": "2e848ed8a3cfea8ba88d2c6ecde1f5ee4ab6d561d0a306933fcfcb5015028ca4",
  "salt_hex": "5ab4a4bf7741347a62ff73e62f4c63ae3ab296ba48008a80f0338dd72c14b99b",
  "nonce_hex": "5dcc965a1b0a6a75c192e1ee",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000467|2027-06-23T00:00:00Z|2e848ed8a3cfea8ba88d2c6ecde1f5ee4ab6d561d0a306933fcfcb5015028ca4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000467 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
