# [BBH-2026-2-000430] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000430` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nockchain/nockchain](https://github.com/nockchain/nockchain) |
| **Pinned Commit** | `9caa041cc137512645aad20bceb775932839f098` (`master`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-g8wp-jqr7-gh9x](https://github.com/nockchain/nockchain/security/advisories/GHSA-g8wp-jqr7-gh9x)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOCK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fc4a96df283bc2a1e8986809b4029c17950e3c6f8b28295c4f59cc8a1617f381` |
| **Plaintext Size** | `3774` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000430",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3774,
  "plaintext_sha256": "fc4a96df283bc2a1e8986809b4029c17950e3c6f8b28295c4f59cc8a1617f381",
  "salt_hex": "9a05507d210c77957cef9f472edc3adf162c6cf2c06e1931397001877e921bcd",
  "nonce_hex": "500910b70fff0e0bb7ff3d44",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000430|2027-06-23T00:00:00Z|fc4a96df283bc2a1e8986809b4029c17950e3c6f8b28295c4f59cc8a1617f381",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000430 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
