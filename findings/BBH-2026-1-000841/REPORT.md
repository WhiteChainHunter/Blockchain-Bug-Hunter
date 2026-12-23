# [BBH-2026-1-000841] S1 High — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000841` |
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
| **Plaintext Commitment (`SHA-256`)** | `c5add44a2933a67e8d20345a337a55c6d075d19651faeb829b4a93745a21da9d` |
| **Plaintext Size** | `5017` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000841",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5017,
  "plaintext_sha256": "c5add44a2933a67e8d20345a337a55c6d075d19651faeb829b4a93745a21da9d",
  "salt_hex": "44dcee93249e7f18eb87228997b06434d8f6a4ad96eb9cfc075bd621b515fc34",
  "nonce_hex": "130c6f047cd9d43f8739844f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000841|2027-01-07T00:00:00Z|c5add44a2933a67e8d20345a337a55c6d075d19651faeb829b4a93745a21da9d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000841 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
