# [BBH-2026-2-000850] S2 Medium — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000850` |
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
| **Plaintext Commitment (`SHA-256`)** | `afb8f078f235533eebb9ec4467d8fe66e4c8ba4fee996961d2f5204bdb39da79` |
| **Plaintext Size** | `2477` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000850",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2477,
  "plaintext_sha256": "afb8f078f235533eebb9ec4467d8fe66e4c8ba4fee996961d2f5204bdb39da79",
  "salt_hex": "abe377703ffab070d2f9f15c29eebdf690f943ccffffc1fa0cbf78afad95c0ce",
  "nonce_hex": "d544c0a4feb4ae3f8fcdc36b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000850|2027-01-07T00:00:00Z|afb8f078f235533eebb9ec4467d8fe66e4c8ba4fee996961d2f5204bdb39da79",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000850 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
