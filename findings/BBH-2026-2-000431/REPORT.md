# [BBH-2026-2-000431] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000431` |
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
| **Plaintext Commitment (`SHA-256`)** | `18a7865647aa372e093b56553628c1fe5764c9973a6dec95d7bd72c1f3a62f8a` |
| **Plaintext Size** | `2831` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000431",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2831,
  "plaintext_sha256": "18a7865647aa372e093b56553628c1fe5764c9973a6dec95d7bd72c1f3a62f8a",
  "salt_hex": "3a93d127bc186262e13cdac3c91cc9d59ff430c5587e3822bb951e901a223b0d",
  "nonce_hex": "c496c627c45136aa7f51e54e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000431|2027-06-23T00:00:00Z|18a7865647aa372e093b56553628c1fe5764c9973a6dec95d7bd72c1f3a62f8a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000431 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
