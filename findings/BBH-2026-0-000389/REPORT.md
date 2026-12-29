# [BBH-2026-0-000389] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000389` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`66f470a5`](https://github.com/nervosnetwork/ckb/commit/66f470a510f906d9fe4ee92cdcc70cbaad78bf90)) |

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
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1762,
  "plaintext_sha256": "ad4cc8a62ae39c1110ad5bf78eb9f22104a62bfdeecf8436120e066da51e5c04",
  "salt_hex": "bb8e7550b897a13ed9712e50d7f02aac2597fe84e788109b52a016cc89a13deb",
  "nonce_hex": "b128a49011efcec8b0764d73",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000389|2027-01-07T00:00:00Z|ad4cc8a62ae39c1110ad5bf78eb9f22104a62bfdeecf8436120e066da51e5c04",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000389 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
