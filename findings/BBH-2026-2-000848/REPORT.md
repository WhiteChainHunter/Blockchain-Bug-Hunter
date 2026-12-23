# [BBH-2026-2-000848] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000848` |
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
| **Plaintext Commitment (`SHA-256`)** | `6500ad3e85af52379465f00674292f220fa38062ea77bd4e2f18723f23e6cf63` |
| **Plaintext Size** | `2403` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000848",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2403,
  "plaintext_sha256": "6500ad3e85af52379465f00674292f220fa38062ea77bd4e2f18723f23e6cf63",
  "salt_hex": "1e051ce7545c80feb740f35d1aac2e8de07f20f4d1bb14ac7508d87ebe8c7968",
  "nonce_hex": "76b8e0f19b3ce4dc1f4007eb",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000848|2027-01-07T00:00:00Z|6500ad3e85af52379465f00674292f220fa38062ea77bd4e2f18723f23e6cf63",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000848 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
