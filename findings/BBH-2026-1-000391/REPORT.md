# [BBH-2026-1-000391] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000391` |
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
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1780,
  "plaintext_sha256": "04b8afa52fc62539692ccf08d8349e6d6f25a881e3f571c3a7938a91786800bc",
  "salt_hex": "fee9de7dd6aaed954db75097a6e86d77656790aba7b98185226be4dee850c570",
  "nonce_hex": "d9054452e57f34303a7fa0fa",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000391|2027-06-23T00:00:00Z|04b8afa52fc62539692ccf08d8349e6d6f25a881e3f571c3a7938a91786800bc",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000391 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
