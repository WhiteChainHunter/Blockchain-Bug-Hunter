# [BBH-2026-1-000546] S1 High — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000546` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `1d87531cfd641e173dbac0ac8c3b211df4d376d579552ea3c696fdfb7f149e1c` |
| **Plaintext Size** | `1896` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000546",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1896,
  "plaintext_sha256": "1d87531cfd641e173dbac0ac8c3b211df4d376d579552ea3c696fdfb7f149e1c",
  "salt_hex": "cd8c397ca72c70a5b0d63bbe8f9190b4e38335ba60eb12e6cd4c84d6e252fbfc",
  "nonce_hex": "f4451d67ea3bf781607240bd",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000546|2027-06-23T00:00:00Z|1d87531cfd641e173dbac0ac8c3b211df4d376d579552ea3c696fdfb7f149e1c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000546 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```
