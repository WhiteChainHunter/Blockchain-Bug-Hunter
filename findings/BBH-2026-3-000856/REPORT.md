# [BBH-2026-3-000856] S3 Low — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000856` |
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
| **Plaintext Commitment (`SHA-256`)** | `c0d9ba830fd7c98e1e3ce6edbb79a60650b8fdf464ea11a598618c1428c6374a` |
| **Plaintext Size** | `3248` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000856",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3248,
  "plaintext_sha256": "c0d9ba830fd7c98e1e3ce6edbb79a60650b8fdf464ea11a598618c1428c6374a",
  "salt_hex": "5e40bc6cc054e2ab74d8a1ddddfca086e086a0bee2cf7f47171b13099c795ff8",
  "nonce_hex": "5d5e2115ed7351f17c3a0fd6",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000856|2027-01-07T00:00:00Z|c0d9ba830fd7c98e1e3ce6edbb79a60650b8fdf464ea11a598618c1428c6374a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000856 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
