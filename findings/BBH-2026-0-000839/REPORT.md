# [BBH-2026-0-000839] S0 Critical — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000839` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `28a52c233505a9bd3a681b3afd8df316e9ac9787ee51fc103ad1bd9e7f3be6d8` |
| **Plaintext Size** | `4688` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000839",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4688,
  "plaintext_sha256": "28a52c233505a9bd3a681b3afd8df316e9ac9787ee51fc103ad1bd9e7f3be6d8",
  "salt_hex": "436e07ec3e815565d4fc54dba61fd3c2ce828c4e5a68b4b96a55fa6f64166505",
  "nonce_hex": "54a6d4bf4ac9f1f8b98d1fa1",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000839|2027-01-07T00:00:00Z|28a52c233505a9bd3a681b3afd8df316e9ac9787ee51fc103ad1bd9e7f3be6d8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000839 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
