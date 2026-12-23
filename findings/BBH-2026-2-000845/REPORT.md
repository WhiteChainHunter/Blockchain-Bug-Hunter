# [BBH-2026-2-000845] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000845` |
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
| **Plaintext Commitment (`SHA-256`)** | `f97a004eb10d40c8b238f83ad672af3cab7fbccf7993933bb53b5433034cecc7` |
| **Plaintext Size** | `3249` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000845",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3249,
  "plaintext_sha256": "f97a004eb10d40c8b238f83ad672af3cab7fbccf7993933bb53b5433034cecc7",
  "salt_hex": "ceb2954aec03782d836cebfab3d21f572e42f7dece3dbfd263f845d22c461c76",
  "nonce_hex": "198c7608b3d3b2deb48a1318",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000845|2027-01-07T00:00:00Z|f97a004eb10d40c8b238f83ad672af3cab7fbccf7993933bb53b5433034cecc7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000845 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
