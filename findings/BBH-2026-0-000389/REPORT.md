# [BBH-2026-0-000389] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000389` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `ad4cc8a62ae39c1110ad5bf78eb9f22104a62bfdeecf8436120e066da51e5c04` |
| **Plaintext Size** | `1762` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000389",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1762,
  "plaintext_sha256": "ad4cc8a62ae39c1110ad5bf78eb9f22104a62bfdeecf8436120e066da51e5c04",
  "salt_hex": "73f69e999b0a5d403a70ae76ae8dadbc0798db8450c92a0b9bcd8973715de6d1",
  "nonce_hex": "22d120db8dd5e7729fce1391",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000389|2027-06-23T00:00:00Z|ad4cc8a62ae39c1110ad5bf78eb9f22104a62bfdeecf8436120e066da51e5c04",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000389 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
