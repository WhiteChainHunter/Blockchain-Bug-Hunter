# [BBH-2026-4-000857] S4 Info — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000857` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `f300679d391d0bcaec32c77f709c22b6e799e35a681d1ea4ee39f2b2378dce81` |
| **Plaintext Size** | `1935` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000857",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1935,
  "plaintext_sha256": "f300679d391d0bcaec32c77f709c22b6e799e35a681d1ea4ee39f2b2378dce81",
  "salt_hex": "f300d637d3af1af27c66072dfc11716bf7d7d4e6b7616d5fe089929c76fcd4ff",
  "nonce_hex": "69fa8e61f69fb55016515e00",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000857|2027-01-07T00:00:00Z|f300679d391d0bcaec32c77f709c22b6e799e35a681d1ea4ee39f2b2378dce81",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000857 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
