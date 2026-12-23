# [BBH-2026-0-000387] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000387` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `641d45ca68339df2e65115ef224797ac3ec28bfe7ca9cee05723ee2344a4794f` |
| **Plaintext Size** | `2621` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000387",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2621,
  "plaintext_sha256": "641d45ca68339df2e65115ef224797ac3ec28bfe7ca9cee05723ee2344a4794f",
  "salt_hex": "e12234c0dfc4bee6dde174391df00dc48a15b0f90a7cf6b7923bbe377ca8b695",
  "nonce_hex": "dd15afbbdcfb0b5201e3e2c0",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000387|2027-06-23T00:00:00Z|641d45ca68339df2e65115ef224797ac3ec28bfe7ca9cee05723ee2344a4794f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000387 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
