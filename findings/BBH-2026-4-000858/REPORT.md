# [BBH-2026-4-000858] S4 Info — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000858` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [neuralblockco/neuralblock](https://github.com/neuralblockco/neuralblock) |
| **Pinned Commit** | `c09b93f5d7b46a059f5933cfaad98afa4572c2c4` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:17Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([neuralblockco/neuralblock#9](https://github.com/neuralblockco/neuralblock/issues/9); PVR disabled on target repo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEU-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `47c98d23f1b721ed4cf7c752e10ca4b9e3ae84a7e6f7138bc856cf6a915e8ea7` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5156ec2c6357e1e93c3095f6706475dc7fd3d21666a16eac22946e55d28e2b16` |
| **Plaintext Size** | `2199` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000858",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2199,
  "plaintext_sha256": "5156ec2c6357e1e93c3095f6706475dc7fd3d21666a16eac22946e55d28e2b16",
  "salt_hex": "276a33308ef4329fdb0cde1fc15553609469aa3329ee3310e69d7245f0a1b9ba",
  "nonce_hex": "9e1d6339b5b00c5ad251c2fd",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000858|2027-01-07T00:00:00Z|5156ec2c6357e1e93c3095f6706475dc7fd3d21666a16eac22946e55d28e2b16",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000858 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
