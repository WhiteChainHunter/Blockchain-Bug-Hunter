# [BBH-2026-1-000392] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000392` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`26949643`](https://github.com/nervosnetwork/ckb/commit/26949643090134fe54ba8fe4f43a2a22f1b445fe)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `282bb1e4df56e142c977e0a09d2022a71bb1cc321efc1d197c3a5c907e768bd4` |
| **Plaintext Size** | `1928` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000392",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1928,
  "plaintext_sha256": "282bb1e4df56e142c977e0a09d2022a71bb1cc321efc1d197c3a5c907e768bd4",
  "salt_hex": "3aa6e074f57a760ba14b03fff901388a0bfce4b867945bbb08b764a8d421ff45",
  "nonce_hex": "f9b7c02b8dc9993e1f3cc2ad",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000392|2027-01-07T00:00:00Z|282bb1e4df56e142c977e0a09d2022a71bb1cc321efc1d197c3a5c907e768bd4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000392 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
