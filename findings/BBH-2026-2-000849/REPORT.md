# [BBH-2026-2-000849] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000849` |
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
| **Plaintext Commitment (`SHA-256`)** | `98dde4c19ea94b11491d1f633ef34d7ed24aa34d392092688b07196377fb5eff` |
| **Plaintext Size** | `3084` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000849",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3084,
  "plaintext_sha256": "98dde4c19ea94b11491d1f633ef34d7ed24aa34d392092688b07196377fb5eff",
  "salt_hex": "e94365dacfa0fcbc7109acff53052b3a74cd79ac2b7af64ff450a9c1372a6c9a",
  "nonce_hex": "02773f1a502abd2e861f4eae",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000849|2027-01-07T00:00:00Z|98dde4c19ea94b11491d1f633ef34d7ed24aa34d392092688b07196377fb5eff",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000849 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
