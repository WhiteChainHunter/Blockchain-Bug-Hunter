# [BBH-2026-2-000397] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000397` |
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
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1601,
  "plaintext_sha256": "c9a219286aa10cf78b5303c35c92f56315354fc535936c2cb1050a005e069bd0",
  "salt_hex": "b30e08142db5908891930d87c0b339a8f3213ee1f9c4806ed52a969d17864ba2",
  "nonce_hex": "244b01d8a911e445331c540c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000397|2027-06-23T00:00:00Z|c9a219286aa10cf78b5303c35c92f56315354fc535936c2cb1050a005e069bd0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000397 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
