# [BBH-2026-2-000395] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000395` |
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
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1610,
  "plaintext_sha256": "197eacabc6660f2e2228e39a845c297b5c63d39033f7cdd3ecef1e0bddce8ab6",
  "salt_hex": "cf0d1ff83e3a231aa45f05260f390839510e6a64457bca357ff74ec8b11f1c77",
  "nonce_hex": "314005e389eee09b90e12a85",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000395|2027-06-23T00:00:00Z|197eacabc6660f2e2228e39a845c297b5c63d39033f7cdd3ecef1e0bddce8ab6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000395 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
