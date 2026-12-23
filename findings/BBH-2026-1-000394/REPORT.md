# [BBH-2026-1-000394] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000394` |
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
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1783,
  "plaintext_sha256": "4d8cfac9500856f3fab81538f758152225faad953e73420ac1671fb67ed3131c",
  "salt_hex": "af567bdfa8b0c34a330b29bc21af962f0f6631ed250d4645b1f9b64aa35b066b",
  "nonce_hex": "671de0d84992568a1c5a8ac6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000394|2027-06-23T00:00:00Z|4d8cfac9500856f3fab81538f758152225faad953e73420ac1671fb67ed3131c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000394 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
