# [BBH-2026-1-000394] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000394` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`c19358f6`](https://github.com/nervosnetwork/ckb/commit/c19358f6893a0fd99f496922def90953d4b9522e)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4d8cfac9500856f3fab81538f758152225faad953e73420ac1671fb67ed3131c` |
| **Plaintext Size** | `1783` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000394",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1783,
  "plaintext_sha256": "4d8cfac9500856f3fab81538f758152225faad953e73420ac1671fb67ed3131c",
  "salt_hex": "2a46b0fbce56909661502c68afe6a92d6a59cc415b95b65575f36a176276681b",
  "nonce_hex": "c496479adcadca79cdcef387",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000394|2027-01-07T00:00:00Z|4d8cfac9500856f3fab81538f758152225faad953e73420ac1671fb67ed3131c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000394 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
