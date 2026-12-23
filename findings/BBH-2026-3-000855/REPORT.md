# [BBH-2026-3-000855] S3 Low — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000855` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `95d32f5548f427615e9f1996271f77bbd9ec70ae8f56893483444488e1f0f656` |
| **Plaintext Size** | `2824` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000855",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2824,
  "plaintext_sha256": "95d32f5548f427615e9f1996271f77bbd9ec70ae8f56893483444488e1f0f656",
  "salt_hex": "b3dead24bd598f2ed3ad54ced8b90cdbeae2c937422f53e2215eaf5b3d6ea070",
  "nonce_hex": "d023a0501a8e5b4b8cdece5d",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000855|2027-01-07T00:00:00Z|95d32f5548f427615e9f1996271f77bbd9ec70ae8f56893483444488e1f0f656",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000855 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
