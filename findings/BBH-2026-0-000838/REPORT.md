# [BBH-2026-0-000838] S0 Critical — Sealed (`NEU-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `neuralblockco/neuralblock` (`main`, commit `c09b93f5d7`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000838` |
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
| **Plaintext Commitment (`SHA-256`)** | `481f3a9149350755aa3640870d9eb7583910a78f227b7d94f5f767b74ed4fa93` |
| **Plaintext Size** | `4392` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000838",
  "key_id": "NEU-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c4efc76626a08e69cd04cd82001d178a8f3023626f0ccf7a6fc78a9c70a0a812",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:17Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 4392,
  "plaintext_sha256": "481f3a9149350755aa3640870d9eb7583910a78f227b7d94f5f767b74ed4fa93",
  "salt_hex": "dcdf1d4bc9f23ceebbceaa4cf65fb78860c506f92d74e68a6b1565cdd558a44e",
  "nonce_hex": "36855dba6f4513a33ac06889",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000838|2027-01-07T00:00:00Z|481f3a9149350755aa3640870d9eb7583910a78f227b7d94f5f767b74ed4fa93",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000838 --key-hex <256-hex-char-NEU-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEU-2026 --key-hex <256-hex-char-NEU-2026-key> --write
```
