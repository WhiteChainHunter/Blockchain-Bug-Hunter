# [BBH-2026-2-000398] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000398` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `9cf025530045c34738191ee3b53268431e501bdb2c84699677097f18941210bf` |
| **Plaintext Size** | `1497` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000398",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1497,
  "plaintext_sha256": "9cf025530045c34738191ee3b53268431e501bdb2c84699677097f18941210bf",
  "salt_hex": "28cb252d40db646d8ab9a7a28568577b49ba7da38b6f7b378b4fcca6ae7ae4fd",
  "nonce_hex": "ea26bb7652510751e0c280a5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000398|2027-06-23T00:00:00Z|9cf025530045c34738191ee3b53268431e501bdb2c84699677097f18941210bf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000398 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
