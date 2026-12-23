# [BBH-2026-1-000393] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000393` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5e785d45fa6abbe24f53a495b4d3e8e7bd3ba08ad3474ff03d19323f19668bf6` |
| **Plaintext Size** | `1861` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000393",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1861,
  "plaintext_sha256": "5e785d45fa6abbe24f53a495b4d3e8e7bd3ba08ad3474ff03d19323f19668bf6",
  "salt_hex": "0e16c8bf6af75d14f9a2724a913af55df26c5c1881dc9adda444b38f750d2d06",
  "nonce_hex": "bafc28df501bbfb88121bdee",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000393|2027-06-23T00:00:00Z|5e785d45fa6abbe24f53a495b4d3e8e7bd3ba08ad3474ff03d19323f19668bf6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000393 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
