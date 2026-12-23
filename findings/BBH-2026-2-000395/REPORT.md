# [BBH-2026-2-000395] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000395` |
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
| **Plaintext Commitment (`SHA-256`)** | `197eacabc6660f2e2228e39a845c297b5c63d39033f7cdd3ecef1e0bddce8ab6` |
| **Plaintext Size** | `1610` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000395",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1610,
  "plaintext_sha256": "197eacabc6660f2e2228e39a845c297b5c63d39033f7cdd3ecef1e0bddce8ab6",
  "salt_hex": "dbe383f08d03b32a428ffabbc87aa8036ebe61b6fc4c87d8c682631b68acb994",
  "nonce_hex": "d4fa3ce418e6532e5af828ec",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000395|2027-01-07T00:00:00Z|197eacabc6660f2e2228e39a845c297b5c63d39033f7cdd3ecef1e0bddce8ab6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000395 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
