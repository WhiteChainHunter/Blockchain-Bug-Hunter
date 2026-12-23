# [BBH-2026-2-000397] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000397` |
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
| **Plaintext Commitment (`SHA-256`)** | `c9a219286aa10cf78b5303c35c92f56315354fc535936c2cb1050a005e069bd0` |
| **Plaintext Size** | `1601` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000397",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1601,
  "plaintext_sha256": "c9a219286aa10cf78b5303c35c92f56315354fc535936c2cb1050a005e069bd0",
  "salt_hex": "cd37e1ed515566c33844810b431ae7a2e092256bdeb7d6c3dfb2ee111a018d90",
  "nonce_hex": "5aecc1d4208deb6f357352a3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000397|2027-01-07T00:00:00Z|c9a219286aa10cf78b5303c35c92f56315354fc535936c2cb1050a005e069bd0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000397 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
