# [BBH-2026-2-000454] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000454` |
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
| **Plaintext Commitment (`SHA-256`)** | `b5efd33ba272457bececf8c7428a36a8a07148a2bf6d35ee32956b4d52dfbdbe` |
| **Plaintext Size** | `4356` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000454",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4356,
  "plaintext_sha256": "b5efd33ba272457bececf8c7428a36a8a07148a2bf6d35ee32956b4d52dfbdbe",
  "salt_hex": "c3883a70da59eed701055745ab269a85f7f02259ab5325804951201b9c94d842",
  "nonce_hex": "277ff6c8d0d2842f758537c8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000454|2027-06-23T00:00:00Z|b5efd33ba272457bececf8c7428a36a8a07148a2bf6d35ee32956b4d52dfbdbe",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000454 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```
