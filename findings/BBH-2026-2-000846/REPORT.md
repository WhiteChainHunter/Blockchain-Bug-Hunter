# [BBH-2026-2-000846] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000846` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `be6e07027b36c72ad735218a44d133d89ed03ba7eb918605511d8caa8f5a4a9b` |
| **Plaintext Size** | `2670` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000846",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2670,
  "plaintext_sha256": "be6e07027b36c72ad735218a44d133d89ed03ba7eb918605511d8caa8f5a4a9b",
  "salt_hex": "10ab46c182beb42ace803100071040c69fc02e06bad3c1056a73f411498d47e0",
  "nonce_hex": "feb3aa17194cf0a6796161b7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000846|2027-01-07T00:00:00Z|be6e07027b36c72ad735218a44d133d89ed03ba7eb918605511d8caa8f5a4a9b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000846 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
