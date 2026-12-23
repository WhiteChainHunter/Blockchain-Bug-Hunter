# [BBH-2026-1-000840] S1 High — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000840` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `bdf49142727e39579d312cf9901c3e594edc7669cdedc18b3f7ff1c12b35af14` |
| **Plaintext Size** | `4346` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000840",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4346,
  "plaintext_sha256": "bdf49142727e39579d312cf9901c3e594edc7669cdedc18b3f7ff1c12b35af14",
  "salt_hex": "cbd21e43504d18fe9914f0b82db94fb6b9f29c6d12044380f86bf43304d79045",
  "nonce_hex": "7b7ec43a08df10dc9de68fa3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000840|2027-01-07T00:00:00Z|bdf49142727e39579d312cf9901c3e594edc7669cdedc18b3f7ff1c12b35af14",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000840 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
