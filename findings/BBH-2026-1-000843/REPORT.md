# [BBH-2026-1-000843] S1 High — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000843` |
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
| **Plaintext Commitment (`SHA-256`)** | `db8eaeb59a372e2186a10bc8a83007096ad8008b9bdb8e0a7ab9275d6bb42653` |
| **Plaintext Size** | `3571` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000843",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3571,
  "plaintext_sha256": "db8eaeb59a372e2186a10bc8a83007096ad8008b9bdb8e0a7ab9275d6bb42653",
  "salt_hex": "ad8e05c9326f6cc52a4e02bdc3dd83c75b2e2c1cd007b499d112befccc2e9bfe",
  "nonce_hex": "c6c9bb921699cf7ff72dac44",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000843|2027-01-07T00:00:00Z|db8eaeb59a372e2186a10bc8a83007096ad8008b9bdb8e0a7ab9275d6bb42653",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000843 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
