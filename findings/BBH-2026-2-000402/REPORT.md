# [BBH-2026-2-000402] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000402` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `11ae957dcfbb0e708612a96464d5f23c68d9f1e10e6180a2d5680a98b3fac891` |
| **Plaintext Size** | `1751` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000402",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1751,
  "plaintext_sha256": "11ae957dcfbb0e708612a96464d5f23c68d9f1e10e6180a2d5680a98b3fac891",
  "salt_hex": "af35c2c68978005ad4e1e70e166f95ca9184c39937924ea1f1788eb02db51bfc",
  "nonce_hex": "b38d829985d9d081e37897b8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000402|2027-01-07T00:00:00Z|11ae957dcfbb0e708612a96464d5f23c68d9f1e10e6180a2d5680a98b3fac891",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000402 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
