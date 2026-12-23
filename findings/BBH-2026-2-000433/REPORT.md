# [BBH-2026-2-000433] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000433` |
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
| **Plaintext Commitment (`SHA-256`)** | `43c64f8cac55f67db3aafca3868de8642718dfc0d0c71687d9282b2785952933` |
| **Plaintext Size** | `3729` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000433",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3729,
  "plaintext_sha256": "43c64f8cac55f67db3aafca3868de8642718dfc0d0c71687d9282b2785952933",
  "salt_hex": "c3f692871fe14fe70e1fe2a69a19a7fd9d9e57b820fe29b4309fe1350261d7bd",
  "nonce_hex": "aee118a785ae2d8d9b5a88ff",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000433|2027-06-23T00:00:00Z|43c64f8cac55f67db3aafca3868de8642718dfc0d0c71687d9282b2785952933",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000433 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
