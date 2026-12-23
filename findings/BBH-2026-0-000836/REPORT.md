# [BBH-2026-0-000836] S0 Critical — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000836` |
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
| **Plaintext Commitment (`SHA-256`)** | `f87f9b55cde48cd92d5c65c119299cb6b25a29bc9caf13603f39fd096670119a` |
| **Plaintext Size** | `5371` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000836",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 5371,
  "plaintext_sha256": "f87f9b55cde48cd92d5c65c119299cb6b25a29bc9caf13603f39fd096670119a",
  "salt_hex": "08bc99671f580229844ed876ee519efccb81044a2db4f42d77679fe7f03cd98a",
  "nonce_hex": "bae57d0ded5fdc9eb0584bd7",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000836|2027-01-07T00:00:00Z|f87f9b55cde48cd92d5c65c119299cb6b25a29bc9caf13603f39fd096670119a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000836 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
