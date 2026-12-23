# [BBH-2026-2-000853] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000853` |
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
| **Plaintext Commitment (`SHA-256`)** | `60e0055307844370b5c0871f68880003a33c8e4587a5414e9c97d6b7489e8cd2` |
| **Plaintext Size** | `5019` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000853",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5019,
  "plaintext_sha256": "60e0055307844370b5c0871f68880003a33c8e4587a5414e9c97d6b7489e8cd2",
  "salt_hex": "991c6e8f9960cd6ccfd35ffafb81f22f74872249eeb0a0993679abf9bae00bc4",
  "nonce_hex": "358cfa07fa19b3b716f2ba71",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000853|2027-01-07T00:00:00Z|60e0055307844370b5c0871f68880003a33c8e4587a5414e9c97d6b7489e8cd2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000853 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
