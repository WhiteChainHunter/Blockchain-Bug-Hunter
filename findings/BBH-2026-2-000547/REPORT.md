# [BBH-2026-2-000547] S2 Medium — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000547` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ec56573ebfb810ed27d37c499d0f362abe197c11ef8c64e0f0c4bd4064c0499c` |
| **Plaintext Size** | `1975` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000547",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1975,
  "plaintext_sha256": "ec56573ebfb810ed27d37c499d0f362abe197c11ef8c64e0f0c4bd4064c0499c",
  "salt_hex": "d74f2830d029765ba13713b1e3f0bbd41ec7188d9a9654dbfacc437fad2d16ef",
  "nonce_hex": "cf28925f022b4eb12676446f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000547|2027-06-23T00:00:00Z|ec56573ebfb810ed27d37c499d0f362abe197c11ef8c64e0f0c4bd4064c0499c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000547 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
