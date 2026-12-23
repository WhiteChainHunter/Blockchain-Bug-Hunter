# [BBH-2026-0-000835] S0 Critical — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000835` |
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
| **Plaintext Commitment (`SHA-256`)** | `97d94b44e6de5c5971a04ed5ca5aa2485dc8f9458d3a450049683f6e38e5e0e5` |
| **Plaintext Size** | `5552` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000835",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5552,
  "plaintext_sha256": "97d94b44e6de5c5971a04ed5ca5aa2485dc8f9458d3a450049683f6e38e5e0e5",
  "salt_hex": "1e0a5ac7105d8c61ac341ba4f637434754e14184eb4067c908c7e1d8559069e3",
  "nonce_hex": "c0c9814a341dc1c27fee3f85",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000835|2027-01-07T00:00:00Z|97d94b44e6de5c5971a04ed5ca5aa2485dc8f9458d3a450049683f6e38e5e0e5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000835 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
