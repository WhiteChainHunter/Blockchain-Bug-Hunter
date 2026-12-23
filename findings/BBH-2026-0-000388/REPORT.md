# [BBH-2026-0-000388] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000388` |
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
| **Plaintext Commitment (`SHA-256`)** | `1d6c4dc58b82bdf4419d862b5e4a6c7d1b4cae2f002799b6ee0112cbfcf89a19` |
| **Plaintext Size** | `1965` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000388",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1965,
  "plaintext_sha256": "1d6c4dc58b82bdf4419d862b5e4a6c7d1b4cae2f002799b6ee0112cbfcf89a19",
  "salt_hex": "6c42478e27438348a8e4aa3750c2f51344d091864d49cbafa0f49e5da016a03f",
  "nonce_hex": "70c852c8d170a57c8f0d4b2f",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000388|2027-06-23T00:00:00Z|1d6c4dc58b82bdf4419d862b5e4a6c7d1b4cae2f002799b6ee0112cbfcf89a19",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000388 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
