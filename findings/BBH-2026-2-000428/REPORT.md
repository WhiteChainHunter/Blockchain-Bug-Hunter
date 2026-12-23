# [BBH-2026-2-000428] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000428` |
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
| **Plaintext Commitment (`SHA-256`)** | `65a9619068645e62afbc1b3c5794ea78e3547606774006eeb36ce34d0f451c22` |
| **Plaintext Size** | `3327` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000428",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3327,
  "plaintext_sha256": "65a9619068645e62afbc1b3c5794ea78e3547606774006eeb36ce34d0f451c22",
  "salt_hex": "0cb711db342a3b33b7d2d3baf3bbec8cb6f0acb2623823996945c1b335aa5581",
  "nonce_hex": "9355f99944360f071fcf8e2f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000428|2027-06-23T00:00:00Z|65a9619068645e62afbc1b3c5794ea78e3547606774006eeb36ce34d0f451c22",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000428 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```
