# [BBH-2026-0-000388] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000388` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`3d28b640`](https://github.com/nervosnetwork/ckb/commit/3d28b64022caa0692843f59e9ecac52b4536c784)) |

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
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1965,
  "plaintext_sha256": "1d6c4dc58b82bdf4419d862b5e4a6c7d1b4cae2f002799b6ee0112cbfcf89a19",
  "salt_hex": "0c1643260c553e18254df2d43fc39fa1e3ab0b6dcf203e6337941e534eb7ad2a",
  "nonce_hex": "921a54963a372c8df41cc2a2",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000388|2027-01-07T00:00:00Z|1d6c4dc58b82bdf4419d862b5e4a6c7d1b4cae2f002799b6ee0112cbfcf89a19",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000388 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```
