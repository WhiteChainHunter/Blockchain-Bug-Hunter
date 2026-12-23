# [BBH-2026-1-000390] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000390` |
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
| **Plaintext Commitment (`SHA-256`)** | `81d966ad1566e80ec220c6a6429239cdc7788610e8a1562acbec02659f2fa306` |
| **Plaintext Size** | `1678` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000390",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1678,
  "plaintext_sha256": "81d966ad1566e80ec220c6a6429239cdc7788610e8a1562acbec02659f2fa306",
  "salt_hex": "d387882ddc4fa86ee9966a84b111144fd1aae6d63059a495f53a229ccaaff231",
  "nonce_hex": "d3f743f395be0affee28af32",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000390|2027-06-23T00:00:00Z|81d966ad1566e80ec220c6a6429239cdc7788610e8a1562acbec02659f2fa306",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000390 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
