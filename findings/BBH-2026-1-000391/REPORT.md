# [BBH-2026-1-000391] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000391` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `04b8afa52fc62539692ccf08d8349e6d6f25a881e3f571c3a7938a91786800bc` |
| **Plaintext Size** | `1780` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000391",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1780,
  "plaintext_sha256": "04b8afa52fc62539692ccf08d8349e6d6f25a881e3f571c3a7938a91786800bc",
  "salt_hex": "34cfd39253c342395c35f88fce1943d9d64a388aabe22f075dd501dd8dbb57c0",
  "nonce_hex": "afc6c33863681b341d5222b2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000391|2027-01-07T00:00:00Z|04b8afa52fc62539692ccf08d8349e6d6f25a881e3f571c3a7938a91786800bc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000391 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
