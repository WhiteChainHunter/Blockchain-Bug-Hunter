# [BBH-2026-0-000386] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000386` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `8da3c148a6a0de5b92e28131f7f0e1e0492db5a26b102e3c69446307041ca6ff` |
| **Plaintext Size** | `3019` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000386",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3019,
  "plaintext_sha256": "8da3c148a6a0de5b92e28131f7f0e1e0492db5a26b102e3c69446307041ca6ff",
  "salt_hex": "1141907e2e539493458fd9f6a501ef1e8018be92f019e9f18406ab12fbf633c4",
  "nonce_hex": "5a8420ea9464455b88530a00",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000386|2027-01-07T00:00:00Z|8da3c148a6a0de5b92e28131f7f0e1e0492db5a26b102e3c69446307041ca6ff",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000386 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
