# [BBH-2026-1-000421] S1 High — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000421` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `cd2ea1f5251df5db147e6656c6fe7b34ee07990000a2ce609cb98763f1097fbc` |
| **Plaintext Size** | `4736` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000421",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4736,
  "plaintext_sha256": "cd2ea1f5251df5db147e6656c6fe7b34ee07990000a2ce609cb98763f1097fbc",
  "salt_hex": "2868befc1dbd4d81c079a23d8d338413d00822c724371676c1739140a36cd481",
  "nonce_hex": "c53a6b29b68db027ca20bce2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000421|2027-06-23T00:00:00Z|cd2ea1f5251df5db147e6656c6fe7b34ee07990000a2ce609cb98763f1097fbc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000421 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
