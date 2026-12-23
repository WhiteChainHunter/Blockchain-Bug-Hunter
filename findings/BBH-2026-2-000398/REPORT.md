# [BBH-2026-2-000398] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000398` |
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
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1497,
  "plaintext_sha256": "9cf025530045c34738191ee3b53268431e501bdb2c84699677097f18941210bf",
  "salt_hex": "2ca6273f84767f8ee431b9fb996066be9f74dc5cbb7d211e0f659171611a6905",
  "nonce_hex": "7ab64b04a754c41a51a48646",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000398|2027-01-07T00:00:00Z|9cf025530045c34738191ee3b53268431e501bdb2c84699677097f18941210bf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000398 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
