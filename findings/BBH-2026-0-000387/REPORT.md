# [BBH-2026-0-000387] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000387` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`66f470a5`](https://github.com/nervosnetwork/ckb/commit/66f470a510f906d9fe4ee92cdcc70cbaad78bf90)) |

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
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2621,
  "plaintext_sha256": "641d45ca68339df2e65115ef224797ac3ec28bfe7ca9cee05723ee2344a4794f",
  "salt_hex": "80514cd78a19736f4fe65989dc6771eb62b5e89b979af4c9910fd466d43583ab",
  "nonce_hex": "8f4ff5a9fcd8aa9a7d253422",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000387|2027-01-07T00:00:00Z|641d45ca68339df2e65115ef224797ac3ec28bfe7ca9cee05723ee2344a4794f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000387 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
