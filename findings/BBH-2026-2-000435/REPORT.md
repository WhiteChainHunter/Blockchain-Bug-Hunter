# [BBH-2026-2-000435] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000435` |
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
| **Plaintext Commitment (`SHA-256`)** | `0ec17e329a4e75785fbd00c6383e62d7c0984ebd6bf15e9277053aa9de477fd9` |
| **Plaintext Size** | `4317` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000435",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4317,
  "plaintext_sha256": "0ec17e329a4e75785fbd00c6383e62d7c0984ebd6bf15e9277053aa9de477fd9",
  "salt_hex": "2a0e062ed8da7a9e7c0fe4abaede81ef1193f686476dfb14c33553c434e4b5c2",
  "nonce_hex": "67db24ccce22c062dec125e8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000435|2027-06-23T00:00:00Z|0ec17e329a4e75785fbd00c6383e62d7c0984ebd6bf15e9277053aa9de477fd9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000435 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
