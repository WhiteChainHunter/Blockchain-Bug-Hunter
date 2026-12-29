# [BBH-2026-1-000393] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000393` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`788c9d47`](https://github.com/nervosnetwork/ckb/commit/788c9d47ec61f90a353a6d828d74414255ee5f26)) |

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
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1861,
  "plaintext_sha256": "5e785d45fa6abbe24f53a495b4d3e8e7bd3ba08ad3474ff03d19323f19668bf6",
  "salt_hex": "4c8cacc1e99724c3d11fa4265dc0c96ad38670e4086e474c3f29a26118a95e23",
  "nonce_hex": "64622e88ac8b3f9aad82c5f7",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000393|2027-01-07T00:00:00Z|5e785d45fa6abbe24f53a495b4d3e8e7bd3ba08ad3474ff03d19323f19668bf6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000393 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
